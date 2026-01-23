"""
Risk & Fragility Agent - Evaluates career futures for market saturation, 
dependency depth, and failure sensitivity.
"""
from typing import Dict, List
from .base_agent import BaseAgent
from .mock_data import (
    SKILL_GRAPH, CAREER_ROLES, MARKET_TRENDS,
    get_skill_by_id, get_role_by_id
)


class RiskFragilityAgent(BaseAgent):
    """
    Evaluates each career future for:
    - Market saturation (how crowded is the field)
    - Dependency depth (how many skills required before value)
    - Failure sensitivity (single points of failure)
    - Technology volatility (how stable is the tech stack)
    """
    
    def __init__(self):
        super().__init__(
            name="Risk & Fragility Analyst",
            description="Evaluates career paths for market risks and failure sensitivity"
        )
    
    def analyze(self, context: Dict) -> Dict:
        """
        Analyze risks for given career scenarios.
        
        Args:
            context: {
                "scenarios": [list of scenarios from ScenarioGeneratorAgent],
                "profile": {"skills": [], "cgpa": ""}
            }
        """
        scenarios = context.get("scenarios", [])
        profile = context.get("profile", {})
        
        if not scenarios:
            return {
                "status": "error",
                "agent": self.name,
                "message": "No scenarios provided for analysis"
            }
        
        analyzed_scenarios = []
        
        for scenario in scenarios:
            risk_analysis = self._analyze_scenario_risk(scenario, profile)
            analyzed_scenarios.append({
                **scenario,
                "risk_analysis": risk_analysis
            })
        
        # Rank by overall resilience
        analyzed_scenarios.sort(
            key=lambda x: x["risk_analysis"]["resilience_score"], 
            reverse=True
        )
        
        return {
            "status": "success",
            "agent": self.name,
            "scenarios_with_risk": analyzed_scenarios,
            "summary": self._generate_risk_summary(analyzed_scenarios),
            "recommendations": self._generate_risk_recommendations(analyzed_scenarios)
        }
    
    def _analyze_scenario_risk(self, scenario: Dict, profile: Dict) -> Dict:
        """Perform detailed risk analysis on a single scenario."""
        role_id = scenario.get("role_id", "fullstack")
        role_data = get_role_by_id(role_id)
        skills_needed = scenario.get("skills_to_acquire", [])
        
        # Calculate individual risk factors
        saturation_risk = self._calculate_saturation_risk(role_data)
        dependency_risk = self._calculate_dependency_risk(skills_needed)
        failure_points = self._identify_failure_points(scenario, profile)
        tech_volatility = self._assess_tech_volatility(role_id)
        market_timing_risk = self._assess_market_timing(role_data, scenario)
        
        # Calculate overall resilience score (0-1, higher is better)
        weights = {
            "saturation": 0.25,
            "dependency": 0.20,
            "failure_points": 0.25,
            "volatility": 0.15,
            "timing": 0.15
        }
        
        resilience_score = (
            (1 - saturation_risk["score"]) * weights["saturation"] +
            (1 - dependency_risk["score"]) * weights["dependency"] +
            (1 - failure_points["risk_score"]) * weights["failure_points"] +
            (1 - tech_volatility["score"]) * weights["volatility"] +
            (1 - market_timing_risk["score"]) * weights["timing"]
        )
        
        return {
            "saturation_risk": saturation_risk,
            "dependency_risk": dependency_risk,
            "failure_points": failure_points,
            "tech_volatility": tech_volatility,
            "market_timing_risk": market_timing_risk,
            "resilience_score": round(resilience_score, 2),
            "overall_risk_level": self._score_to_level(1 - resilience_score),
            "antifragile_elements": self._find_antifragile_elements(scenario)
        }
    
    def _calculate_saturation_risk(self, role_data: Dict) -> Dict:
        """Calculate market saturation risk."""
        if not role_data:
            return {"score": 0.5, "level": "medium", "explanation": "Unknown role"}
        
        # saturation_index: 0 = saturated, 1 = undersupplied
        saturation_index = role_data.get("saturation_index", 0.5)
        risk_score = 1 - saturation_index
        
        return {
            "score": round(risk_score, 2),
            "level": self._score_to_level(risk_score),
            "explanation": self._explain_saturation(saturation_index),
            "job_openings_estimate": role_data.get("salary_range", [80000, 120000])
        }
    
    def _calculate_dependency_risk(self, skills_needed: List[str]) -> Dict:
        """Calculate risk from skill dependencies."""
        if not skills_needed:
            return {"score": 0.1, "level": "low", "chain_length": 0}
        
        # Calculate dependency chain length
        max_chain = 0
        for skill in skills_needed:
            chain = self._calculate_skill_chain_depth(skill)
            max_chain = max(max_chain, chain)
        
        # More dependencies = higher risk
        risk_score = min(max_chain / 5, 1.0)  # Normalize to 0-1
        
        return {
            "score": round(risk_score, 2),
            "level": self._score_to_level(risk_score),
            "chain_length": max_chain,
            "explanation": f"Requires {len(skills_needed)} skills with {max_chain} levels of prerequisites",
            "critical_path": skills_needed[:3]
        }
    
    def _calculate_skill_chain_depth(self, skill_id: str, visited: set = None) -> int:
        """Calculate how deep the skill prerequisite chain goes."""
        if visited is None:
            visited = set()
        
        if skill_id in visited:
            return 0
        
        visited.add(skill_id)
        skill_data = get_skill_by_id(skill_id)
        
        if not skill_data or not skill_data.get("prerequisites"):
            return 0
        
        max_depth = 0
        for prereq in skill_data.get("prerequisites", []):
            depth = self._calculate_skill_chain_depth(prereq, visited)
            max_depth = max(max_depth, depth)
        
        return max_depth + 1
    
    def _identify_failure_points(self, scenario: Dict, profile: Dict) -> Dict:
        """Identify single points of failure in the career path."""
        failure_points = []
        
        skills_needed = scenario.get("skills_to_acquire", [])
        current_skills = profile.get("skills", [])
        
        # Check for bottleneck skills (skills with many dependents)
        for skill in skills_needed:
            skill_data = get_skill_by_id(skill)
            if skill_data:
                # If skill unlocks many things, it's a bottleneck
                unlocks = len(skill_data.get("unlocks", []))
                if unlocks >= 3:
                    failure_points.append({
                        "type": "skill_bottleneck",
                        "item": skill_data.get("name", skill),
                        "impact": "high",
                        "explanation": f"Blocks access to {unlocks} other skills"
                    })
        
        # Check for certification dependencies
        role_id = scenario.get("role_id", "")
        role_data = get_role_by_id(role_id)
        if role_data and "certification" in str(role_data.get("nice_to_have", [])).lower():
            failure_points.append({
                "type": "certification",
                "item": "Industry certification",
                "impact": "medium",
                "explanation": "May be required for some positions"
            })
        
        # Academic performance risk
        cgpa = float(profile.get("cgpa", "7.0") or "7.0")
        if cgpa < 7.0:
            failure_points.append({
                "type": "academic",
                "item": "GPA filter",
                "impact": "medium",
                "explanation": "Some companies filter by GPA in initial screening"
            })
        
        risk_score = min(len(failure_points) * 0.2, 1.0)
        
        return {
            "points": failure_points,
            "count": len(failure_points),
            "risk_score": round(risk_score, 2),
            "mitigation_strategies": self._generate_mitigations(failure_points)
        }
    
    def _assess_tech_volatility(self, role_id: str) -> Dict:
        """Assess how volatile the technology stack is."""
        role_data = get_role_by_id(role_id)
        if not role_data:
            return {"score": 0.5, "level": "medium"}
        
        # Map role to market category
        role_to_category = {
            "ml-engineer": "ai-ml",
            "data-scientist": "ai-ml",
            "ai-researcher": "ai-ml",
            "devops": "cloud",
            "cloud-architect": "cloud",
            "cybersecurity": "security",
            "frontend": "frontend",
            "backend": "backend",
            "fullstack": "backend"
        }
        
        category = role_to_category.get(role_id, "backend")
        market_data = MARKET_TRENDS.get(category, {})
        volatility = market_data.get("volatility", 0.1)
        
        return {
            "score": round(volatility, 2),
            "level": self._score_to_level(volatility),
            "explanation": f"Technology stack shows {volatility*100:.0f}% yearly volatility",
            "emerging_tech": market_data.get("emerging_technologies", [])[:3]
        }
    
    def _assess_market_timing(self, role_data: Dict, scenario: Dict) -> Dict:
        """Assess risk of poor market timing."""
        if not role_data:
            return {"score": 0.5, "level": "medium"}
        
        time_months = scenario.get("time_to_achieve_months", 18)
        growth_rate = role_data.get("growth_rate", 0.2)
        
        # If taking too long in a fast-changing market, higher risk
        if time_months > 24 and growth_rate > 0.3:
            risk = 0.6
            explanation = "Long preparation time in rapidly evolving field"
        elif time_months > 18:
            risk = 0.4
            explanation = "Moderate time investment, market may shift"
        else:
            risk = 0.2
            explanation = "Quick path to market entry"
        
        return {
            "score": round(risk, 2),
            "level": self._score_to_level(risk),
            "explanation": explanation,
            "optimal_window_months": 12 if growth_rate > 0.3 else 18
        }
    
    def _find_antifragile_elements(self, scenario: Dict) -> List[str]:
        """Identify elements that benefit from uncertainty."""
        antifragile = []
        
        skills = scenario.get("skills_to_acquire", [])
        
        # Foundational skills are antifragile
        foundational = ["python", "sql", "javascript", "git", "linux-basics"]
        for skill in skills:
            if skill in foundational:
                antifragile.append(f"{skill} - transferable across many roles")
        
        # High-demand skills
        for skill in skills:
            skill_data = get_skill_by_id(skill)
            if skill_data and skill_data.get("market_demand", 0) > 0.85:
                antifragile.append(f"{skill} - high persistent demand")
        
        return antifragile[:3]
    
    def _score_to_level(self, score: float) -> str:
        """Convert numeric score to risk level."""
        if score < 0.3:
            return "low"
        elif score < 0.6:
            return "medium"
        else:
            return "high"
    
    def _explain_saturation(self, index: float) -> str:
        """Generate human-readable saturation explanation."""
        if index > 0.7:
            return "High demand, relatively few qualified candidates"
        elif index > 0.4:
            return "Balanced market with steady opportunities"
        else:
            return "Competitive market, many candidates per position"
    
    def _generate_mitigations(self, failure_points: List[Dict]) -> List[str]:
        """Generate mitigation strategies for failure points."""
        mitigations = []
        
        for fp in failure_points:
            if fp["type"] == "skill_bottleneck":
                mitigations.append(f"Prioritize {fp['item']} early in your learning path")
            elif fp["type"] == "certification":
                mitigations.append("Start certification prep alongside skill building")
            elif fp["type"] == "academic":
                mitigations.append("Focus on portfolio projects to offset GPA concerns")
        
        return mitigations
    
    def _generate_risk_summary(self, analyzed: List[Dict]) -> str:
        """Generate overall risk summary."""
        if not analyzed:
            return "No scenarios analyzed"
        
        best = analyzed[0]
        worst = analyzed[-1]
        
        return (
            f"Most resilient path: {best.get('target_role', 'Unknown')} "
            f"(resilience: {best['risk_analysis']['resilience_score']}). "
            f"Highest risk path: {worst.get('target_role', 'Unknown')} "
            f"(resilience: {worst['risk_analysis']['resilience_score']})."
        )
    
    def _generate_risk_recommendations(self, analyzed: List[Dict]) -> List[str]:
        """Generate actionable risk recommendations."""
        recommendations = []
        
        for scenario in analyzed[:2]:  # Top 2 scenarios
            risk = scenario.get("risk_analysis", {})
            
            if risk.get("dependency_risk", {}).get("level") == "high":
                recommendations.append(
                    f"For {scenario['target_role']}: Start with foundational skills early"
                )
            
            if risk.get("failure_points", {}).get("count", 0) > 2:
                recommendations.append(
                    f"For {scenario['target_role']}: Build multiple backup paths"
                )
            
            if risk.get("tech_volatility", {}).get("level") == "high":
                recommendations.append(
                    f"For {scenario['target_role']}: Stay updated with emerging trends"
                )
        
        return recommendations[:4]
