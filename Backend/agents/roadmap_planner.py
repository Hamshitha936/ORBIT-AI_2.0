"""
Roadmap Planner Agent - Converts selected futures into step-by-step, 
time-based career roadmaps.
"""
from typing import Dict, List
import datetime
from .base_agent import BaseAgent
from .mock_data import (
    SKILL_GRAPH, CAREER_ROLES, COURSES,
    get_skill_by_id, get_role_by_id, get_skills_for_role
)


class RoadmapPlannerAgent(BaseAgent):
    """
    Converts career scenarios into actionable, time-based roadmaps.
    Each roadmap includes:
    - Step-by-step milestones
    - Duration estimates
    - Specific actions and resources
    - Explanations of why each step matters
    """
    
    def __init__(self):
        super().__init__(
            name="Roadmap Planner",
            description="Converts career futures into step-by-step, time-based roadmaps"
        )
    
    def analyze(self, context: Dict) -> Dict:
        """
        Generate detailed roadmaps for selected scenarios.
        
        Args:
            context: {
                "selected_scenario": {...scenario data...},
                "profile": {"skills": [], "cgpa": "", "yearsToGraduation": ""},
                "preferences": {"pace": "normal/accelerated/relaxed"}
            }
        """
        scenario = context.get("selected_scenario")
        profile = context.get("profile", {})
        preferences = context.get("preferences", {})
        
        if not scenario:
            return {
                "status": "error",
                "agent": self.name,
                "message": "No scenario provided for roadmap generation"
            }
        
        # Try AI-generated roadmap first
        if self.api_key:
            ai_roadmap = self._generate_ai_roadmap(scenario, profile, preferences)
            if ai_roadmap:
                return ai_roadmap
        
        # Fall back to graph-based generation
        return self._generate_graph_roadmap(scenario, profile, preferences)
    
    def _generate_ai_roadmap(self, scenario: Dict, profile: Dict, 
                             preferences: Dict) -> Dict:
        """Generate roadmap using Gemini AI."""
        pace = preferences.get("pace", "normal")
        
        prompt = f"""
        You are a Career Roadmap Planner. Create a detailed, actionable roadmap.
        
        Target Role: {scenario.get('target_role', 'Software Developer')}
        Skills to Acquire: {', '.join(scenario.get('skills_to_acquire', []))}
        Timeline: {scenario.get('time_to_achieve_months', 18)} months
        
        Student Profile:
        - Current Skills: {', '.join(profile.get('skills', ['none']))}
        - CGPA: {profile.get('cgpa', 'N/A')}
        - Years to Graduation: {max(1, profile.get('passing_out_year', datetime.datetime.now().year + 2) - datetime.datetime.now().year)}

        
        Pace Preference: {pace}
        
        Create a 5-step roadmap. Each step must have:
        1. Clear milestone name
        2. Duration in weeks
        3. 3-4 specific actions
        4. Resources/courses to use
        5. Why this step matters
        6. What it unlocks
        
        Respond ONLY in this exact JSON format:
        {{
            "roadmap": {{
                "title": "Roadmap to [Role]",
                "total_duration_months": 18,
                "steps": [
                    {{
                        "step_number": 1,
                        "milestone": "Milestone Name",
                        "duration_weeks": 6,
                        "status": "current",
                        "actions": ["Action 1", "Action 2", "Action 3"],
                        "resources": ["Course/Resource 1", "Resource 2"],
                        "skills_covered": ["Skill 1", "Skill 2"],
                        "why_it_matters": "Explanation",
                        "unlocks": ["What this enables"]
                    }}
                ]
            }}
        }}
        
        First step status should be "current", others "upcoming".
        """
        
        response = self._call_llm(prompt)
        result = self._parse_json_response(response)
        
        if result and "roadmap" in result:
            return {
                "status": "success",
                "agent": self.name,
                "roadmap": result["roadmap"],
                "source": "ai"
            }
        
        return None
    
    def _generate_graph_roadmap(self, scenario: Dict, profile: Dict,
                                preferences: Dict) -> Dict:
        """Generate roadmap from knowledge graph."""
        role_id = scenario.get("role_id", "fullstack")
        role_data = get_role_by_id(role_id)
        current_skills = set(profile.get("skills", []))
        skills_needed = scenario.get("skills_to_acquire", [])
        
        # Calculate pace multiplier
        pace = preferences.get("pace", "normal")
        pace_multiplier = {"relaxed": 1.3, "normal": 1.0, "accelerated": 0.75}.get(pace, 1.0)
        
        # Order skills by dependency (topological sort simplified)
        ordered_skills = self._order_skills_by_dependency(skills_needed, current_skills)
        
        # Group skills into steps
        steps = self._create_milestone_steps(ordered_skills, role_data, pace_multiplier)
        
        # Add final job preparation step
        steps.append(self._create_final_step(role_data, len(steps) + 1))
        
        # Calculate total duration
        total_weeks = sum(s["duration_weeks"] for s in steps)
        
        return {
            "status": "success",
            "agent": self.name,
            "roadmap": {
                "title": f"Roadmap to {role_data.get('title', 'Your Goal')}",
                "role_id": role_id,
                "total_duration_months": round(total_weeks / 4, 1),
                "total_duration_weeks": total_weeks,
                "steps": steps,
                "checkpoint_reviews": self._generate_checkpoints(steps),
                "success_metrics": self._define_success_metrics(role_data)
            },
            "source": "knowledge_graph"
        }
    
    def _order_skills_by_dependency(self, skills: List[str], 
                                    current: set) -> List[str]:
        """Order skills by prerequisite dependencies."""
        ordered = []
        remaining = set(skills)
        learned = current.copy()
        
        max_iterations = len(skills) * 2
        iteration = 0
        
        while remaining and iteration < max_iterations:
            iteration += 1
            made_progress = False
            
            for skill in list(remaining):
                skill_data = get_skill_by_id(skill)
                prereqs = set(skill_data.get("prerequisites", []))
                
                # Can learn if all prereqs are learned
                if prereqs.issubset(learned):
                    ordered.append(skill)
                    remaining.remove(skill)
                    learned.add(skill)
                    made_progress = True
            
            # If stuck, add skill with fewest unmet prereqs
            if not made_progress and remaining:
                next_skill = min(
                    remaining,
                    key=lambda s: len(
                        set(get_skill_by_id(s).get("prerequisites", [])) - learned
                    )
                )
                ordered.append(next_skill)
                remaining.remove(next_skill)
                learned.add(next_skill)
        
        return ordered
    
    def _create_milestone_steps(self, ordered_skills: List[str], 
                                role_data: Dict,
                                pace_multiplier: float) -> List[Dict]:
        """Create roadmap steps from ordered skills."""
        steps = []
        skills_per_step = max(1, len(ordered_skills) // 4)  # Aim for ~4 steps
        
        for i in range(0, len(ordered_skills), skills_per_step):
            step_skills = ordered_skills[i:i + skills_per_step]
            step_number = len(steps) + 1
            
            # Calculate duration
            total_weeks = sum(
                get_skill_by_id(s).get("learning_time_weeks", 4)
                for s in step_skills
            )
            adjusted_weeks = int(total_weeks * pace_multiplier)
            
            # Generate step data
            step = {
                "step_number": step_number,
                "milestone": self._generate_milestone_name(step_skills, step_number),
                "duration_weeks": adjusted_weeks,
                "status": "current" if step_number == 1 else "upcoming",
                "skills_covered": step_skills,
                "actions": self._generate_actions(step_skills),
                "resources": self._find_resources(step_skills),
                "why_it_matters": self._explain_step_importance(step_skills, role_data),
                "unlocks": self._get_unlocked_skills(step_skills)
            }
            
            steps.append(step)
        
        return steps
    
    def _generate_milestone_name(self, skills: List[str], step_num: int) -> str:
        """Generate a descriptive milestone name."""
        if not skills:
            return f"Step {step_num}"
        
        # Get skill names
        skill_names = [
            get_skill_by_id(s).get("name", s.title()) for s in skills
        ]
        
        # Generate milestone based on skills
        if len(skill_names) == 1:
            return f"Master {skill_names[0]}"
        elif len(skill_names) == 2:
            return f"Learn {skill_names[0]} & {skill_names[1]}"
        else:
            category = get_skill_by_id(skills[0]).get("category", "skills")
            return f"Build {category.title()} Foundation"
    
    def _generate_actions(self, skills: List[str]) -> List[str]:
        """Generate specific actions for learning skills."""
        actions = []
        
        for skill in skills[:2]:  # Limit to top 2 skills per step
            skill_data = get_skill_by_id(skill)
            skill_name = skill_data.get("name", skill.title())
            
            actions.append(f"Complete {skill_name} fundamentals course")
            actions.append(f"Build 2-3 practice projects using {skill_name}")
        
        actions.append("Document learning in portfolio")
        
        return actions[:4]
    
    def _find_resources(self, skills: List[str]) -> List[str]:
        """Find learning resources for skills."""
        resources = []
        
        for skill in skills:
            for course_id, course in COURSES.items():
                if skill in course.get("skills_taught", []):
                    resources.append(
                        f"{course['name']} ({course['provider']})"
                    )
        
        if not resources:
            resources.append("Self-paced online courses")
            resources.append("Official documentation")
        
        return resources[:3]
    
    def _explain_step_importance(self, skills: List[str], role_data: Dict) -> str:
        """Explain why this step matters for the career goal."""
        required = set(role_data.get("required_skills", []))
        skill_set = set(skills)
        
        overlap = skill_set & required
        
        if overlap:
            return f"Core requirement for {role_data.get('title', 'your goal')}"
        else:
            return "Builds foundation for advanced concepts"
    
    def _get_unlocked_skills(self, skills: List[str]) -> List[str]:
        """Get skills that are unlocked by completing these skills."""
        unlocked = set()
        
        for skill in skills:
            skill_data = get_skill_by_id(skill)
            for u in skill_data.get("unlocks", []):
                unlocked.add(u)
        
        return list(unlocked)[:3]
    
    def _create_final_step(self, role_data: Dict, step_number: int) -> Dict:
        """Create the final job preparation step."""
        return {
            "step_number": step_number,
            "milestone": "Job-Ready Preparation",
            "duration_weeks": 4,
            "status": "upcoming",
            "skills_covered": ["interview-prep", "portfolio", "networking"],
            "actions": [
                "Build capstone project showcasing all skills",
                "Create compelling portfolio website",
                "Practice technical interview questions",
                "Apply to positions and network actively"
            ],
            "resources": [
                "LeetCode/HackerRank for practice",
                "LinkedIn optimization guides",
                "Mock interview platforms"
            ],
            "why_it_matters": f"Transition from learning to landing your {role_data.get('title', 'target role')}",
            "unlocks": ["Career entry", "Professional network", "Industry experience"]
        }
    
    def _generate_checkpoints(self, steps: List[Dict]) -> List[Dict]:
        """Generate review checkpoints throughout the roadmap."""
        checkpoints = []
        
        # Add checkpoint after every 2 steps
        cumulative_weeks = 0
        for i, step in enumerate(steps):
            cumulative_weeks += step["duration_weeks"]
            
            if (i + 1) % 2 == 0:
                checkpoints.append({
                    "at_week": cumulative_weeks,
                    "review_items": [
                        "Assess skill mastery",
                        "Review portfolio progress",
                        "Adjust timeline if needed"
                    ]
                })
        
        return checkpoints
    
    def _define_success_metrics(self, role_data: Dict) -> List[Dict]:
        """Define measurable success metrics for the roadmap."""
        return [
            {
                "metric": "Skills Acquired",
                "target": len(role_data.get("required_skills", [])),
                "unit": "skills"
            },
            {
                "metric": "Projects Completed",
                "target": 5,
                "unit": "projects"
            },
            {
                "metric": "Portfolio Pieces",
                "target": 3,
                "unit": "showcase items"
            },
            {
                "metric": "Interview Readiness",
                "target": 80,
                "unit": "percent confidence"
            }
        ]
