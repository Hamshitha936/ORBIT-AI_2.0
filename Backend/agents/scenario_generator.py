"""
Scenario Generator Agent - Generates multiple valid career futures by traversing the knowledge graph.
"""
from typing import Dict, List
import datetime
from .base_agent import BaseAgent
from .mock_data import (
    SKILL_GRAPH, CAREER_ROLES, ALUMNI_TRAJECTORIES,
    get_skills_for_role, calculate_skill_gap, get_alumni_by_profile
)


class ScenarioGeneratorAgent(BaseAgent):
    """
    Traverses the knowledge graph to generate 3-5 valid career futures.
    Each future represents a distinct path the student could take.
    """
    
    def __init__(self):
        super().__init__(
            name="Scenario Generator",
            description="Generates multiple valid career futures by traversing knowledge graph"
        )
    
    def analyze(self, context: Dict) -> Dict:
        """
        Generate career scenarios based on student profile.
        
        Args:
            context: {
                "profile": {"skills": [], "cgpa": "", "interests": [], "yearsToGraduation": ""},
                "preferences": {"risk_tolerance": "low/medium/high"}
            }
        """
        profile = context.get("profile", {})
        current_skills = profile.get("skills", [])
        interests = profile.get("area_of_interest", [])
        
        # Calculate years to graduation, floor at 1
        current_year = datetime.datetime.now().year
        passing_year = profile.get("passing_out_year", current_year + 2)
        years_available = max(1, passing_year - current_year)
        
        
        # Use LLM if available for richer scenarios
        if self.api_key:
            scenarios = self._generate_ai_scenarios(profile)
            if scenarios:
                return scenarios
        
        # Fallback: Generate scenarios from knowledge graph
        return self._generate_graph_scenarios(current_skills, interests, years_available)
    
    def _generate_ai_scenarios(self, profile: Dict) -> Dict:
        """Use Gemini to generate rich career scenarios."""
        prompt = f"""
        You are a Career Scenario Generator for engineering students.
        
        Student Profile:
        - Current Skills: {', '.join(profile.get('skills', ['none']))}
        - CGPA: {profile.get('cgpa', 'N/A')}
        - Interests: {', '.join(profile.get('area_of_interest', ['technology']))}
        - Years to Graduation: {max(1, profile.get('passing_out_year', datetime.datetime.now().year + 2) - datetime.datetime.now().year)}

        
        Generate 4 distinct career scenarios. Each scenario should be a different career path.
        Consider: market demand, skill transferability, growth potential, and student interests.
        
        Respond ONLY in this exact JSON format:
        {{
            "scenarios": [
                {{
                    "id": "scenario_1",
                    "target_role": "Role Title",
                    "role_id": "role-id",
                    "probability_of_success": 0.85,
                    "time_to_achieve_months": 18,
                    "key_milestones": ["Milestone 1", "Milestone 2", "Milestone 3"],
                    "skills_to_acquire": ["skill1", "skill2"],
                    "why_recommended": "Brief explanation",
                    "market_outlook": "growing/stable/declining",
                    "risk_level": "low/medium/high"
                }}
            ],
            "reasoning": "Brief explanation of why these scenarios were chosen"
        }}
        """
        
        response = self._call_llm(prompt)
        result = self._parse_json_response(response)
        
        if result and "scenarios" in result:
            return {
                "status": "success",
                "agent": self.name,
                "scenarios": result["scenarios"],
                "reasoning": result.get("reasoning", ""),
                "source": "ai"
            }
        return None
    
    def _generate_graph_scenarios(self, current_skills: List[str], 
                                   interests: List[str], years: int) -> Dict:
        """Generate scenarios by traversing the knowledge graph."""
        scenarios = []
        
        # Rank roles by fit
        role_scores = []
        for role_id, role_data in CAREER_ROLES.items():
            score = self._calculate_role_fit(
                current_skills, interests, role_data, years
            )
            role_scores.append((role_id, role_data, score))
        
        # Sort by score and take top 4
        role_scores.sort(key=lambda x: x[2], reverse=True)
        
        for i, (role_id, role_data, score) in enumerate(role_scores[:4]):
            skill_gap = calculate_skill_gap(current_skills, role_id)
            alumni = get_alumni_by_profile(current_skills, role_id)
            
            scenarios.append({
                "id": f"scenario_{i+1}",
                "target_role": role_data["title"],
                "role_id": role_id,
                "probability_of_success": round(score * (1 - role_data["fragility_score"]), 2),
                "time_to_achieve_months": max(6, skill_gap["total_learning_weeks"] // 4 * 4),
                "key_milestones": self._generate_milestones(skill_gap["missing_skills"]),
                "skills_to_acquire": skill_gap["missing_skills"],
                "why_recommended": self._generate_recommendation_reason(
                    role_data, current_skills, interests
                ),
                "market_outlook": self._get_market_outlook(role_data["growth_rate"]),
                "risk_level": self._assess_risk(role_data),
                "alumni_precedent": len(alumni) > 0,
                "readiness_score": round(skill_gap["readiness_score"], 2)
            })
        
        return {
            "status": "success",
            "agent": self.name,
            "scenarios": scenarios,
            "reasoning": f"Generated {len(scenarios)} scenarios based on skill overlap, market demand, and career interests.",
            "source": "knowledge_graph"
        }
    
    def _calculate_role_fit(self, skills: List[str], interests: List[str],
                           role_data: Dict, years: int) -> float:
        """Calculate how well a role fits the student."""
        score = 0.0
        
        # Skill overlap
        required = set(role_data.get("required_skills", []))
        current = set(skills)
        overlap = len(current & required) / max(len(required), 1)
        score += overlap * 0.4
        
        # Interest alignment (simple keyword matching)
        role_categories = [role_data.get("title", "").lower()]
        interest_match = any(
            any(cat in interest.lower() for cat in role_categories)
            for interest in interests
        )
        if interest_match:
            score += 0.2
        
        # Market demand
        demand = role_data.get("growth_rate", 0.15)
        score += min(demand, 0.5) * 0.3
        
        # Time feasibility
        skill_gap = calculate_skill_gap(skills, list(CAREER_ROLES.keys())[0])
        months_needed = skill_gap["total_learning_weeks"] / 4
        if months_needed <= years * 12:
            score += 0.1
        
        return min(score, 1.0)
    
    def _generate_milestones(self, missing_skills: List[str]) -> List[str]:
        """Generate key milestones from missing skills."""
        milestones = []
        for skill in missing_skills[:3]:
            skill_data = SKILL_GRAPH.get(skill, {})
            skill_name = skill_data.get("name", skill.title())
            milestones.append(f"Master {skill_name}")
        
        if len(missing_skills) > 3:
            milestones.append("Complete specialized projects")
        milestones.append("Build portfolio & prepare for interviews")
        
        return milestones[:5]
    
    def _generate_recommendation_reason(self, role_data: Dict, 
                                        skills: List[str], 
                                        interests: List[str]) -> str:
        """Generate a reason why this role is recommended."""
        reasons = []
        
        # Check skill overlap
        required = set(role_data.get("required_skills", []))
        current = set(skills)
        overlap = len(current & required)
        if overlap > 0:
            reasons.append(f"builds on {overlap} existing skills")
        
        # Check market
        if role_data.get("growth_rate", 0) > 0.25:
            reasons.append("high market growth")
        
        # Check saturation
        if role_data.get("saturation_index", 0.5) > 0.5:
            reasons.append("undersupplied talent market")
        
        return f"Recommended because: {', '.join(reasons)}" if reasons else "Good career path option"
    
    def _get_market_outlook(self, growth_rate: float) -> str:
        """Convert growth rate to market outlook."""
        if growth_rate > 0.30:
            return "growing rapidly"
        elif growth_rate > 0.20:
            return "growing"
        elif growth_rate > 0.10:
            return "stable"
        else:
            return "declining"
    
    def _assess_risk(self, role_data: Dict) -> str:
        """Assess risk level based on role data."""
        fragility = role_data.get("fragility_score", 0.5)
        saturation = role_data.get("saturation_index", 0.5)
        
        risk_score = fragility * 0.6 + (1 - saturation) * 0.4
        
        if risk_score < 0.3:
            return "low"
        elif risk_score < 0.5:
            return "medium"
        else:
            return "high"
