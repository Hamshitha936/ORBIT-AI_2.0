import os
import json
from openai import OpenAI
from fastapi import HTTPException
from pydantic import BaseModel
from schemas import (
    LearningPathGenerateRequest,
    LearningPathGeneratedContent,
    MilestoneSchema,
    ResourceSchema
)
import asyncio
from services.resource_search import resolve_all_milestone_resources
import logging

logger = logging.getLogger(__name__)

_DEV_MODE = os.getenv("DEV_MODE", "False").lower() in ("true", "1", "yes")
if _DEV_MODE:
    logger.warning(
        "=" * 70 + "\n"
        "DEV_MODE=true - Learning Path generation is serving HARDCODED STUB\n"
        "content ('Python Programming Mastery') regardless of the topic/goal\n"
        "requested. Real Groq generation is DISABLED. Unset DEV_MODE in .env\n"
        "before relying on generated output.\n" + "=" * 70
    )


class RateLimitException(Exception):
    pass

# Groq OpenAI Compatible Client
client = OpenAI(
    base_url="https://api.groq.com/openai/v1",
    api_key=os.getenv("GROQ_API_KEY")
)

def call_groq(prompt: str) -> str:
    try:
        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[
                {"role": "system", "content": "Return ONLY valid JSON, no markdown code fences, no explanation, no extra text."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.4,
            max_tokens=2048
        )
        return response.choices[0].message.content
    except Exception as e:
        error_msg = str(e).lower()
        if "429" in error_msg or "rate limit" in error_msg or "too many requests" in error_msg:
            raise RateLimitException(str(e))
        raise HTTPException(status_code=500, detail=f"AI Service Error: {str(e)}")

def parse_json_with_retry(prompt: str, schema_class, max_attempts=3):
    current_prompt = prompt
    for attempt in range(max_attempts):
        raw_response = call_groq(current_prompt)
        
        # Clean response if the model still returns markdown fences
        clean_response = raw_response.strip()
        if clean_response.startswith("```json"):
            clean_response = clean_response[7:]
        elif clean_response.startswith("```"):
            clean_response = clean_response[3:]
        if clean_response.endswith("```"):
            clean_response = clean_response[:-3]
            
        try:
            parsed_data = json.loads(clean_response)
            return schema_class(**parsed_data)
        except (json.JSONDecodeError, ValueError, TypeError) as e:
            if attempt == max_attempts - 1:
                print(f"Failed to parse JSON on last attempt. Raw response: {clean_response}")
                raise HTTPException(status_code=500, detail="Failed to generate valid structured data from AI.")
            
            # Retry prompt
            current_prompt += "\n\nYour previous response was not valid JSON. Return ONLY valid JSON, no markdown code fences, no extra text."
            
    raise HTTPException(status_code=500, detail="Unexpected failure during AI generation.")

def _get_stub_learning_path() -> LearningPathGeneratedContent:
    return LearningPathGeneratedContent(
        title="Python Programming Mastery",
        total_weeks=4,
        milestones=[
            MilestoneSchema(
                week_range="Week 1",
                title="Python Basics and Syntax",
                topics=["Variables", "Data Types", "Control Flow"],
                estimated_hours=10,
                skills_gained=["Basic Python", "Logic building"],
                resources=[
                    ResourceSchema(title="Python for Beginners", type="video", url="https://youtube.com"),
                    ResourceSchema(title="Python Documentation", type="docs", url="https://docs.python.org")
                ]
            ),
            MilestoneSchema(
                week_range="Week 2",
                title="Data Structures",
                topics=["Lists", "Dictionaries", "Sets", "Tuples"],
                estimated_hours=10,
                skills_gained=["Data manipulation", "Collections"],
                resources=[
                    ResourceSchema(title="Data Structures in Python", type="article", url="https://freecodecamp.org"),
                    ResourceSchema(title="Dicts and Sets video", type="video", url="https://youtube.com")
                ]
            ),
            MilestoneSchema(
                week_range="Week 3",
                title="Functions and Modules",
                topics=["Functions", "Scope", "Imports", "Standard Library"],
                estimated_hours=10,
                skills_gained=["Modular programming", "Code reuse"],
                resources=[
                    ResourceSchema(title="Python Functions Deep Dive", type="course", url="https://coursera.org")
                ]
            )
        ]
    )

def _get_stub_reroute_milestones(completed_count: int, deadline_weeks: int) -> list[MilestoneSchema]:
    # A simple stub that just adds 1 or 2 new adapted milestones
    return [
        MilestoneSchema(
            week_range=f"Week {completed_count + 1}",
            title="Slower Paced Review",
            topics=["Review previous concepts", "Additional Practice"],
            estimated_hours=10,
            skills_gained=["Consolidated understanding"],
            resources=[
                ResourceSchema(title="Extra Practice Problems", type="article", url="https://freecodecamp.org")
            ]
        ),
        MilestoneSchema(
            week_range=f"Week {completed_count + 2}",
            title="Continuing from basics",
            topics=["Next logical step after review"],
            estimated_hours=10,
            skills_gained=["Resuming progress"],
            resources=[
                ResourceSchema(title="Continuing Python", type="video", url="https://youtube.com")
            ]
        )
    ]

def generate_learning_path(request: LearningPathGenerateRequest) -> LearningPathGeneratedContent:
    dev_mode = os.getenv("DEV_MODE", "False").lower() in ("true", "1", "yes")
    if dev_mode:
        logger.warning(
            f"[LEARNING_PATH_STUB] DEV_MODE active - returning stub content "
            f"for requested topic='{request.topic}' goal='{request.goal}' "
            f"(stub is unrelated to this request)."
        )
        return _get_stub_learning_path()

    # STEP A: Skill sequencing
    step_a_prompt = f"Given the topic '{request.topic}' for a {request.current_level} learner with the goal '{request.goal}', list the prerequisite-ordered skills needed, from foundational to advanced. Return ONLY a JSON array of skill name strings, nothing else."
    
    try:
        skills_response = call_groq(step_a_prompt)
    except RateLimitException as e:
        logger.warning(
            f"[LEARNING_PATH_STUB] Groq rate limit during generate step A for "
            f"topic='{request.topic}' - falling back to stub content. error={e}"
        )
        return _get_stub_learning_path()
    skills_clean = skills_response.strip()
    if skills_clean.startswith("```json"):
        skills_clean = skills_clean[7:]
    elif skills_clean.startswith("```"):
        skills_clean = skills_clean[3:]
    if skills_clean.endswith("```"):
        skills_clean = skills_clean[:-3]
        
    try:
        skills_from_step_a = json.loads(skills_clean)
        if not isinstance(skills_from_step_a, list):
            skills_from_step_a = []
    except Exception:
        skills_from_step_a = []

    # Get JSON schema from Pydantic
    schema_json = LearningPathGeneratedContent.schema_json()
    
    # STEP B: Milestone expansion
    step_b_prompt = f"""You are an expert curriculum designer. Given:
- Topic: {request.topic}
- Learner level: {request.current_level}
- Learning style: {request.learning_style}
- Hours available per week: {request.hours_per_week}
- Goal: {request.goal}
- Deadline: {request.deadline_weeks} weeks
- Ordered skill list: {json.dumps(skills_from_step_a)}

Generate a week-by-week learning path. Return ONLY valid JSON matching this exact schema (no markdown fences, no explanation, JSON only):
{schema_json}

Rules:
- Total estimated hours across all milestones must roughly fit within hours_per_week * deadline_weeks
- Adapt resource 'type' fields to match learning_style (visual learners get more 'video' type, reading learners get more 'article'/'docs' type)
- Milestones must be ordered logically from foundational to advanced
- CRITICAL RESOURCE RULE: Do NOT return a 'url' or 'title' for resources. Instead, provide a highly descriptive 'search_query' and a 'type' (video, article, course, docs, book). E.g., "PCB design basics for beginners" or "React hooks deep dive tutorial". The system will dynamically resolve these queries into real links.
- Each milestone must have 2-4 resources.
"""

    try:
        result = parse_json_with_retry(step_b_prompt, LearningPathGeneratedContent)
    except RateLimitException as e:
        logger.warning(
            f"[LEARNING_PATH_STUB] Groq rate limit during generate step B for "
            f"topic='{request.topic}' - falling back to stub content. error={e}"
        )
        return _get_stub_learning_path()
    
    # Resolve all resource links concurrently
    asyncio.run(resolve_all_milestone_resources(result.milestones))
    
    return result


class CareerContextSchema(BaseModel):
    avg_salary_range: str
    demand_level: str
    related_roles: list[str]
    top_skills: list[str]


def generate_career_context(topic: str) -> dict:
    """Generate career context data for a given learning topic using AI."""
    dev_mode = os.getenv("DEV_MODE", "False").lower() in ("true", "1", "yes")
    if dev_mode:
        logger.warning(
            f"[LEARNING_PATH_STUB] DEV_MODE active - returning stub career_context "
            f"for requested topic='{topic}' (stub is unrelated to this request)."
        )
        return {
            "avg_salary_range": "$80,000 - $130,000",
            "demand_level": "High",
            "related_roles": ["Software Engineer", "Data Analyst", "ML Engineer"],
            "top_skills": ["Python", "SQL", "Machine Learning"]
        }

    prompt = f"""Given the learning topic "{topic}", provide career market context. Return ONLY valid JSON matching this exact structure (no markdown, no explanation):
{{
    "avg_salary_range": "e.g. $80,000 - $130,000 (use realistic US salary ranges)",
    "demand_level": "one of: Very High, High, Medium, Low",
    "related_roles": ["3-5 job titles that this skill is relevant for"],
    "top_skills": ["4-6 most in-demand skills in this field"]
}}"""

    try:
        result = parse_json_with_retry(prompt, CareerContextSchema, max_attempts=2)
        return result.dict()
    except Exception as e:
        # Non-critical — return None if it fails, don't block path generation,
        # but still log so a silent Groq failure isn't invisible.
        logger.warning(f"[LEARNING_PATH_STUB] career_context generation failed for topic='{topic}', returning None. error={e}")
        return None


class RerouteResponseWrapper(BaseModel):
    milestones: list[MilestoneSchema]


def reroute_learning_path(path, completed_milestones, current_milestone, struggle_reason: str) -> list[MilestoneSchema]:
    dev_mode = os.getenv("DEV_MODE", "False").lower() in ("true", "1", "yes")
    completed_count = len(completed_milestones)
    
    if dev_mode:
        logger.warning(
            f"[LEARNING_PATH_STUB] DEV_MODE active - returning stub reroute "
            f"milestones for path_id={getattr(path, 'id', '?')} topic='{getattr(path, 'topic', '?')}' "
            f"(stub is unrelated to this request)."
        )
        return _get_stub_reroute_milestones(completed_count, path.deadline_weeks)

    total_milestones_count = len(path.milestones)
    weeks_remaining = max(1, path.deadline_weeks - completed_count)
    
    schema_json = RerouteResponseWrapper.schema_json()

    prompt = f"""The learner is currently on milestone '{current_milestone.title}' and has flagged it as: {struggle_reason}. They have {weeks_remaining} weeks left in their original {path.deadline_weeks}-week plan and have completed {completed_count} of {total_milestones_count} milestones so far.

Regenerate ONLY the remaining milestones (do not repeat completed ones), adjusting pace, difficulty, and resource types accordingly. Keep the exact same JSON schema as before, but wrapped in a root object with a 'milestones' array. Return ONLY valid JSON matching this schema:
{schema_json}

CRITICAL RESOURCE RULE: Do NOT return a 'url' or 'title' for resources. Instead, provide a highly descriptive 'search_query' and a 'type' (video, article, course, docs, book). E.g., "PCB design basics for beginners".
"""

    try:
        wrapper = parse_json_with_retry(prompt, RerouteResponseWrapper)
    except RateLimitException as e:
        logger.warning(
            f"[LEARNING_PATH_STUB] Groq rate limit during reroute for "
            f"path_id={getattr(path, 'id', '?')} - falling back to stub content. error={e}"
        )
        return _get_stub_reroute_milestones(completed_count, path.deadline_weeks)
    
    # Resolve all resource links concurrently
    asyncio.run(resolve_all_milestone_resources(wrapper.milestones))
    
    return wrapper.milestones
