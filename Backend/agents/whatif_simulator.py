"""
What-If Simulation Agent - Tests counterfactual scenarios like skill delays,
academic setbacks, or market shifts.
"""
from typing import Dict, List
from .base_agent import BaseAgent
from .mock_data import (
    SKILL_GRAPH, CAREER_ROLES, MARKET_TRENDS,
    calculate_skill_gap, get_role_by_id
)


class WhatIfSimulatorAgent(BaseAgent):
    """
    Tests counterfactual scenarios to evaluate path robustness.
    Simulates:
    - Skill acquisition delays
    - Academic setbacks (failed courses, lower GPA)
    - Market shifts (demand changes, new technologies)
    - External factors (economy, industry changes)
    """
    
    def __init__(self):
        super().__init__(
            name="What-If Simulator",
            description="Tests counterfactual scenarios to evaluate path robustness"
        )
    
    def analyze(self, context: Dict) -> Dict:
        """
        Run what-if simulations on career scenarios.
        
        Args:
            context: {
                "scenarios": [list of scenarios],
                "profile": {"skills": [], "cgpa": ""},
                "simulations_requested": ["skill_delay", "market_shift", "academic_setback"]
            }
        """
        scenarios = context.get("scenarios", [])
        profile = context.get("profile", {})
        requested_sims = context.get("simulations_requested", [
            "skill_delay", "market_shift", "academic_setback"
        ])
        
        if not scenarios:
            return {
                "status": "error",
                "agent": self.name,
                "message": "No scenarios provided for simulation"
            }
        
        simulation_results = []
        
        for scenario in scenarios:
            scenario_sims = {
                "scenario_id": scenario.get("id"),
                "target_role": scenario.get("target_role"),
                "simulations": {}
            }
            
            for sim_type in requested_sims:
                sim_result = self._run_simulation(scenario, profile, sim_type)
                scenario_sims["simulations"][sim_type] = sim_result
            
            # Calculate overall robustness
            scenario_sims["robustness_score"] = self._calculate_robustness(
                scenario_sims["simulations"]
            )
            scenario_sims["survives_disruption"] = scenario_sims["robustness_score"] > 0.5
            
            simulation_results.append(scenario_sims)
        
        # Rank by robustness
        simulation_results.sort(key=lambda x: x["robustness_score"], reverse=True)
        
        return {
            "status": "success",
            "agent": self.name,
            "simulation_results": simulation_results,
            "most_robust_path": simulation_results[0] if simulation_results else None,
            "insights": self._generate_insights(simulation_results)
        }
    
    def _run_simulation(self, scenario: Dict, profile: Dict, sim_type: str) -> Dict:
        """Run a specific type of simulation."""
        simulators = {
            "skill_delay": self._simulate_skill_delay,
            "market_shift": self._simulate_market_shift,
            "academic_setback": self._simulate_academic_setback,
            "internship_miss": self._simulate_internship_miss,
            "economy_downturn": self._simulate_economy_downturn,
            "tech_obsolescence": self._simulate_tech_obsolescence
        }
        
        simulator = simulators.get(sim_type, self._simulate_generic)
        return simulator(scenario, profile)
    
    def _simulate_skill_delay(self, scenario: Dict, profile: Dict) -> Dict:
        """Simulate what happens if key skill acquisition is delayed."""
        skills_needed = scenario.get("skills_to_acquire", [])
        original_time = scenario.get("time_to_achieve_months", 18)
        
        if not skills_needed:
            return {
                "impact": "none",
                "severity": 0.0,
                "outcome": "No skills to delay",
                "recovery_possible": True
            }
        
        # Assume 2-month delay on first critical skill
        critical_skill = skills_needed[0]
        skill_data = SKILL_GRAPH.get(critical_skill, {})
        delay_weeks = 8
        
        new_time = original_time + (delay_weeks / 4)
        time_increase = delay_weeks / 4 / original_time
        
        # Check cascading effects
        cascade_skills = skill_data.get("unlocks", [])
        cascade_blocked = [s for s in cascade_skills if s in skills_needed]
        
        severity = min(0.3 + len(cascade_blocked) * 0.15 + time_increase, 1.0)
        
        return {
            "simulation": f"2-month delay learning {skill_data.get('name', critical_skill)}",
            "impact": self._severity_to_impact(severity),
            "severity": round(severity, 2),
            "original_timeline_months": original_time,
            "new_timeline_months": round(new_time, 1),
            "cascade_effects": cascade_blocked,
            "outcome": self._generate_delay_outcome(severity, cascade_blocked),
            "recovery_possible": severity < 0.7,
            "recovery_strategy": f"Parallel learning of {cascade_blocked[0] if cascade_blocked else 'related skills'}"
        }
    
    def _simulate_market_shift(self, scenario: Dict, profile: Dict) -> Dict:
        """Simulate what happens if market demand shifts."""
        role_id = scenario.get("role_id", "fullstack")
        role_data = get_role_by_id(role_id)
        
        if not role_data:
            return {
                "impact": "unknown",
                "severity": 0.5,
                "outcome": "Role data not available"
            }
        
        current_demand = 0.85  # Normalized current demand
        
        # Simulate 20% demand decrease
        new_demand = current_demand * 0.8
        saturation_increase = 0.15  # More candidates per job
        
        # Calculate impact based on role fragility
        fragility = role_data.get("fragility_score", 0.3)
        severity = fragility * 0.6 + saturation_increase * 0.4
        
        # Check if skills are transferable
        required_skills = role_data.get("required_skills", [])
        transferable_count = sum(
            1 for s in required_skills 
            if SKILL_GRAPH.get(s, {}).get("market_demand", 0) > 0.7
        )
        transfer_ratio = transferable_count / max(len(required_skills), 1)
        
        return {
            "simulation": f"20% decrease in {role_data['title']} demand",
            "impact": self._severity_to_impact(severity),
            "severity": round(severity, 2),
            "demand_change": "-20%",
            "saturation_change": f"+{saturation_increase*100:.0f}%",
            "outcome": self._generate_market_outcome(severity, role_data['title']),
            "recovery_possible": transfer_ratio > 0.5,
            "transferable_skills_ratio": round(transfer_ratio, 2),
            "alternative_roles": self._find_alternative_roles(required_skills)
        }
    
    def _simulate_academic_setback(self, scenario: Dict, profile: Dict) -> Dict:
        """Simulate impact of academic setback (lower GPA, failed course)."""
        current_cgpa = float(profile.get("cgpa", "8.0") or "8.0")
        
        # Simulate 0.5 GPA drop
        new_cgpa = max(current_cgpa - 0.5, 5.0)
        
        # Calculate severity based on role requirements
        role_id = scenario.get("role_id", "fullstack")
        
        # Different roles have different GPA sensitivity
        gpa_sensitive_roles = ["ai-researcher", "data-scientist", "ml-engineer"]
        is_sensitive = role_id in gpa_sensitive_roles
        
        if new_cgpa < 6.0:
            severity = 0.8 if is_sensitive else 0.5
        elif new_cgpa < 7.0:
            severity = 0.5 if is_sensitive else 0.3
        elif new_cgpa < 8.0:
            severity = 0.3 if is_sensitive else 0.15
        else:
            severity = 0.1
        
        return {
            "simulation": f"GPA drops from {current_cgpa:.1f} to {new_cgpa:.1f}",
            "impact": self._severity_to_impact(severity),
            "severity": round(severity, 2),
            "original_gpa": current_cgpa,
            "new_gpa": new_cgpa,
            "outcome": self._generate_academic_outcome(severity, is_sensitive),
            "recovery_possible": True,
            "recovery_strategy": "Strong portfolio and projects can offset GPA concerns",
            "affected_opportunities": "Some large corporations with GPA cutoffs"
        }
    
    def _simulate_internship_miss(self, scenario: Dict, profile: Dict) -> Dict:
        """Simulate missing an internship opportunity."""
        role_id = scenario.get("role_id", "fullstack")
        time_months = scenario.get("time_to_achieve_months", 18)
        
        # Internship impact varies by role
        internship_weight = {
            "ml-engineer": 0.7,
            "data-scientist": 0.6,
            "ai-researcher": 0.8,
            "fullstack": 0.5,
            "frontend": 0.4,
            "backend": 0.5,
            "devops": 0.5,
            "cybersecurity": 0.6
        }
        
        weight = internship_weight.get(role_id, 0.5)
        severity = weight * 0.7  # Missing internship is significant
        
        return {
            "simulation": "Failed to secure summer internship",
            "impact": self._severity_to_impact(severity),
            "severity": round(severity, 2),
            "timeline_delay_months": 3,
            "outcome": "Delayed practical experience and industry exposure",
            "recovery_possible": True,
            "recovery_strategy": "Open source contributions, personal projects, or volunteer work"
        }
    
    def _simulate_economy_downturn(self, scenario: Dict, profile: Dict) -> Dict:
        """Simulate economic downturn affecting job market."""
        role_id = scenario.get("role_id", "fullstack")
        role_data = get_role_by_id(role_id)
        
        # Some roles are more recession-proof
        recession_resistance = {
            "cybersecurity": 0.8,
            "devops": 0.7,
            "ml-engineer": 0.65,
            "data-scientist": 0.6,
            "fullstack": 0.5,
            "frontend": 0.4,
            "backend": 0.55,
            "ai-researcher": 0.5
        }
        
        resistance = recession_resistance.get(role_id, 0.5)
        severity = 1 - resistance
        
        return {
            "simulation": "Economic recession with 30% hiring freeze",
            "impact": self._severity_to_impact(severity),
            "severity": round(severity, 2),
            "hiring_reduction": "30%",
            "outcome": f"{role_data.get('title', 'This role')} shows {'good' if resistance > 0.6 else 'moderate' if resistance > 0.4 else 'concerning'} recession resistance",
            "recovery_possible": True,
            "time_to_recovery_months": 12 if severity < 0.5 else 18
        }
    
    def _simulate_tech_obsolescence(self, scenario: Dict, profile: Dict) -> Dict:
        """Simulate key technology becoming obsolete."""
        skills_needed = scenario.get("skills_to_acquire", [])
        
        if not skills_needed:
            return {
                "impact": "none",
                "severity": 0.0,
                "outcome": "No specific technology risk"
            }
        
        # Check for potentially volatile skills
        volatile_skills = []
        for skill in skills_needed:
            skill_data = SKILL_GRAPH.get(skill, {})
            # Framework-specific skills are more volatile
            if skill_data.get("category") in ["frontend", "framework"]:
                volatile_skills.append(skill)
        
        severity = min(len(volatile_skills) * 0.2, 0.8)
        
        return {
            "simulation": "Key framework becomes obsolete (e.g., major version break)",
            "impact": self._severity_to_impact(severity),
            "severity": round(severity, 2),
            "at_risk_skills": volatile_skills,
            "outcome": self._generate_obsolescence_outcome(volatile_skills),
            "recovery_possible": True,
            "recovery_strategy": "Focus on fundamentals over frameworks"
        }
    
    def _simulate_generic(self, scenario: Dict, profile: Dict) -> Dict:
        """Generic simulation fallback."""
        return {
            "impact": "medium",
            "severity": 0.5,
            "outcome": "Moderate disruption expected",
            "recovery_possible": True
        }
    
    def _calculate_robustness(self, simulations: Dict) -> float:
        """Calculate overall robustness score from simulations."""
        if not simulations:
            return 0.5
        
        total_severity = sum(
            sim.get("severity", 0.5) for sim in simulations.values()
        )
        avg_severity = total_severity / len(simulations)
        
        return round(1 - avg_severity, 2)
    
    def _severity_to_impact(self, severity: float) -> str:
        """Convert severity score to impact label."""
        if severity < 0.25:
            return "minimal"
        elif severity < 0.5:
            return "moderate"
        elif severity < 0.75:
            return "significant"
        else:
            return "severe"
    
    def _generate_delay_outcome(self, severity: float, cascade: List[str]) -> str:
        """Generate human-readable outcome for skill delay."""
        if severity < 0.3:
            return "Minor timeline adjustment, path remains viable"
        elif severity < 0.6:
            return f"Notable delay affecting {len(cascade)} dependent skills"
        else:
            return "Significant disruption, consider parallel learning strategies"
    
    def _generate_market_outcome(self, severity: float, role: str) -> str:
        """Generate human-readable outcome for market shift."""
        if severity < 0.3:
            return f"{role} remains accessible despite market changes"
        elif severity < 0.6:
            return f"{role} becomes more competitive, strong portfolio crucial"
        else:
            return f"{role} market significantly impacted, consider pivoting"
    
    def _generate_academic_outcome(self, severity: float, is_sensitive: bool) -> str:
        """Generate human-readable outcome for academic setback."""
        if severity < 0.3:
            return "Limited impact on career prospects"
        elif severity < 0.6:
            if is_sensitive:
                return "May need to strengthen portfolio to compensate"
            return "Minor disadvantage in initial screening"
        else:
            return "Significant barrier for some opportunities, focus on skills"
    
    def _generate_obsolescence_outcome(self, volatile: List[str]) -> str:
        """Generate human-readable outcome for tech obsolescence."""
        if not volatile:
            return "Technology stack shows good longevity"
        elif len(volatile) == 1:
            return f"Monitor {volatile[0]} for major changes"
        else:
            return f"Multiple frameworks at risk: {', '.join(volatile[:2])}"
    
    def _find_alternative_roles(self, skills: List[str]) -> List[str]:
        """Find alternative roles that share skills."""
        alternatives = []
        skill_set = set(skills)
        
        for role_id, role_data in CAREER_ROLES.items():
            role_skills = set(role_data.get("required_skills", []))
            overlap = len(skill_set & role_skills)
            if overlap >= 2:
                alternatives.append({
                    "role": role_data["title"],
                    "skill_overlap": overlap
                })
        
        alternatives.sort(key=lambda x: x["skill_overlap"], reverse=True)
        return [a["role"] for a in alternatives[:3]]
    
    def _generate_insights(self, results: List[Dict]) -> List[str]:
        """Generate actionable insights from simulation results."""
        insights = []
        
        if not results:
            return ["No simulations completed"]
        
        # Most robust path
        best = results[0]
        insights.append(
            f"Most robust path: {best['target_role']} "
            f"(robustness: {best['robustness_score']})"
        )
        
        # Common weaknesses
        all_sims = []
        for r in results:
            for sim_type, sim in r.get("simulations", {}).items():
                if sim.get("severity", 0) > 0.5:
                    all_sims.append(sim_type)
        
        if all_sims:
            common = max(set(all_sims), key=all_sims.count)
            insights.append(f"Most common vulnerability across paths: {common.replace('_', ' ')}")
        
        return insights
