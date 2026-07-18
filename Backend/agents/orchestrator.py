"""
Agent Orchestrator - Coordinates all agents and manages collaborative decision-making.
"""
from typing import Dict, List, Optional
import time
import logging

logger = logging.getLogger(__name__)
logging.basicConfig(level=logging.INFO, format='%(levelname)s: %(message)s')
from .base_agent import BaseAgent, AgentMessage
from .scenario_generator import ScenarioGeneratorAgent
from .risk_fragility import RiskFragilityAgent
from .whatif_simulator import WhatIfSimulatorAgent
from .roadmap_planner import RoadmapPlannerAgent
from .rerouting_agent import ReRoutingAgent


class AgentOrchestrator:
    """
    Coordinates all ORBIT AI agents for collaborative career navigation.
    
    Workflow:
    1. Scenario Generator creates possible futures
    2. Risk & Fragility Agent evaluates each future
    3. What-If Simulator tests robustness
    4. Roadmap Planner creates detailed plans for top scenarios
    5. Re-Routing Agent monitors and adjusts
    """
    
    def __init__(self):
        self.agents = {
            "scenario_generator": ScenarioGeneratorAgent(),
            "risk_analyzer": RiskFragilityAgent(),
            "whatif_simulator": WhatIfSimulatorAgent(),
            "roadmap_planner": RoadmapPlannerAgent(),
            "rerouting": ReRoutingAgent()
        }
        self.conversation_history: List[AgentMessage] = []
    
    def generate_career_analysis(self, profile: Dict, 
                                  preferences: Optional[Dict] = None) -> Dict:
        """
        Run full career analysis pipeline.
        
        Args:
            profile: Student profile with skills, cgpa, interests
            preferences: Optional preferences for pace, risk tolerance
        
        Returns:
            Complete career analysis with scenarios, risks, simulations, and roadmap
        """
        preferences = preferences or {}
        
        result = {
            "status": "success",
            "profile_analyzed": profile,
            "agents_consulted": [],
            "reasoning_trace": []
        }
        
        # Step 1: Generate scenarios
        self._log_step("Generating career scenarios...")
        t0 = time.time()
        scenarios_result = self.agents["scenario_generator"].analyze({
            "profile": profile,
            "preferences": preferences
        })
        t1 = time.time()
        logger.info(f"[ORCHESTRATOR] Scenario Generator completed in {t1 - t0:.2f}s")
        
        result["agents_consulted"].append("scenario_generator")
        result["reasoning_trace"].append({
            "agent": "Scenario Generator",
            "action": "Generated career futures",
            "output_summary": f"Created {len(scenarios_result.get('scenarios', []))} scenarios"
        })
        
        if scenarios_result.get("status") != "success":
            result["status"] = "partial"
            result["error"] = "Scenario generation failed"
            return result
        
        scenarios = scenarios_result.get("scenarios", [])
        result["scenarios"] = scenarios
        
        # Step 2: Risk analysis
        self._log_step("Analyzing risks and fragility...")
        t0 = time.time()
        risk_result = self.agents["risk_analyzer"].analyze({
            "scenarios": scenarios,
            "profile": profile
        })
        t1 = time.time()
        logger.info(f"[ORCHESTRATOR] Risk Analyzer completed in {t1 - t0:.2f}s")
        
        result["agents_consulted"].append("risk_analyzer")
        result["reasoning_trace"].append({
            "agent": "Risk & Fragility Analyst",
            "action": "Evaluated risks for each scenario",
            "output_summary": risk_result.get("summary", "Risk analysis complete")
        })
        
        result["risk_analysis"] = risk_result
        ranked_scenarios = risk_result.get("scenarios_with_risk", scenarios)
        
        # Step 3: What-If simulations
        self._log_step("Running what-if simulations...")
        t0 = time.time()
        whatif_result = self.agents["whatif_simulator"].analyze({
            "scenarios": ranked_scenarios,
            "profile": profile,
            "simulations_requested": ["skill_delay", "market_shift", "academic_setback"]
        })
        t1 = time.time()
        logger.info(f"[ORCHESTRATOR] What-If Simulator completed in {t1 - t0:.2f}s")
        
        result["agents_consulted"].append("whatif_simulator")
        result["reasoning_trace"].append({
            "agent": "What-If Simulator",
            "action": "Tested counterfactual scenarios",
            "output_summary": f"Most robust: {whatif_result.get('most_robust_path', {}).get('target_role', 'N/A')}"
        })
        
        result["simulations"] = whatif_result
        
        # Step 4: Generate roadmap for top scenario
        self._log_step("Creating detailed roadmap...")
        
        # Select best scenario (most robust + best risk profile)
        best_scenario = self._select_best_scenario(
            ranked_scenarios, 
            whatif_result.get("simulation_results", [])
        )
        
        t0 = time.time()
        roadmap_result = self.agents["roadmap_planner"].analyze({
            "selected_scenario": best_scenario,
            "profile": profile,
            "preferences": preferences
        })
        t1 = time.time()
        logger.info(f"[ORCHESTRATOR] Roadmap Planner completed in {t1 - t0:.2f}s")
        
        result["agents_consulted"].append("roadmap_planner")
        result["reasoning_trace"].append({
            "agent": "Roadmap Planner",
            "action": "Created step-by-step roadmap",
            "output_summary": f"Roadmap for {best_scenario.get('target_role', 'selected goal')}"
        })
        
        result["selected_scenario"] = best_scenario
        result["roadmap"] = roadmap_result.get("roadmap")
        
        # Step 5: Initial monitoring setup
        result["monitoring"] = {
            "agent": "Re-Routing Navigator",
            "status": "Active",
            "next_checkpoint": roadmap_result.get("roadmap", {}).get("checkpoint_reviews", [{}])[0] if roadmap_result.get("roadmap", {}).get("checkpoint_reviews") else {},
            "message": "Will monitor progress and alert if re-routing needed"
        }
        
        # Generate overall summary
        result["summary"] = self._generate_summary(result)
        
        return result
    
    def check_progress(self, roadmap: Dict, progress: Dict, 
                       signals: Optional[Dict] = None, 
                       profile: Optional[Dict] = None) -> Dict:
        """
        Check current progress and get re-routing recommendations.
        
        Args:
            roadmap: Current roadmap
            progress: Current progress state
            signals: Any alerts or issues
            profile: Student profile
        """
        signals = signals or {}
        profile = profile or {}
        
        return self.agents["rerouting"].analyze({
            "current_roadmap": roadmap,
            "progress": progress,
            "signals": signals,
            "profile": profile
        })
    
    def get_micro_actions(self, roadmap: Dict, progress: Dict) -> List[Dict]:
        """Get micro-actions for mobile GPS experience."""
        return self.agents["rerouting"].suggest_micro_actions({
            "current_roadmap": roadmap,
            "progress": progress
        })
    
    def simulate_scenario(self, scenario: Dict, profile: Dict,
                         simulation_type: str) -> Dict:
        """Run a specific what-if simulation."""
        return self.agents["whatif_simulator"].analyze({
            "scenarios": [scenario],
            "profile": profile,
            "simulations_requested": [simulation_type]
        })
    
    def regenerate_roadmap(self, scenario: Dict, profile: Dict,
                          preferences: Optional[Dict] = None) -> Dict:
        """Generate a new roadmap for a specific scenario."""
        return self.agents["roadmap_planner"].analyze({
            "selected_scenario": scenario,
            "profile": profile,
            "preferences": preferences or {}
        })
    
    def _select_best_scenario(self, ranked_scenarios: List[Dict],
                              simulation_results: List[Dict]) -> Dict:
        """Select the best scenario based on risk and robustness."""
        if not ranked_scenarios:
            return {}
        
        # Create lookup for robustness scores
        robustness_lookup = {
            r["scenario_id"]: r["robustness_score"]
            for r in simulation_results
        }
        
        # Score each scenario
        scored = []
        for scenario in ranked_scenarios:
            risk_score = scenario.get("risk_analysis", {}).get("resilience_score", 0.5)
            robustness = robustness_lookup.get(scenario.get("id"), 0.5)
            
            # Weighted combination
            combined_score = risk_score * 0.4 + robustness * 0.6
            scored.append((scenario, combined_score))
        
        # Return best scenario
        scored.sort(key=lambda x: x[1], reverse=True)
        return scored[0][0]
    
    def _generate_summary(self, result: Dict) -> Dict:
        """Generate executive summary of the analysis."""
        scenarios = result.get("scenarios", [])
        selected = result.get("selected_scenario", {})
        roadmap = result.get("roadmap", {})
        
        return {
            "recommended_path": selected.get("target_role", "Not determined"),
            "total_scenarios_analyzed": len(scenarios),
            "estimated_timeline": f"{roadmap.get('total_duration_months', 'N/A')} months",
            "key_skills_to_learn": selected.get("skills_to_acquire", [])[:5],
            "success_probability": selected.get("probability_of_success", 0),
            "risk_level": selected.get("risk_analysis", {}).get("overall_risk_level", "medium"),
            "agents_involved": result.get("agents_consulted", [])
        }
    
    def _log_step(self, message: str):
        """Log a step in the orchestration process."""
        print(f"[Orchestrator] {message}")
    
    def get_agent_reasoning(self) -> List[Dict]:
        """Get reasoning traces from all agents."""
        reasoning = []
        for name, agent in self.agents.items():
            reasoning.append({
                "agent": agent.name,
                "description": agent.description,
                "reasoning": agent.get_reasoning()
            })
        return reasoning


# Convenience function for quick analysis
def analyze_career(profile: Dict, preferences: Optional[Dict] = None) -> Dict:
    """
    Quick function to run full career analysis.
    
    Usage:
        from agents.orchestrator import analyze_career
        result = analyze_career({
            "skills": ["python", "sql"],
            "cgpa": "8.5",
            "interests": ["data science", "machine learning"],
            "yearsToGraduation": "2"
        })
    """
    orchestrator = AgentOrchestrator()
    return orchestrator.generate_career_analysis(profile, preferences)
