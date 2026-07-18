"""
Agent Orchestrator - local computation only.

Runs the full ORBIT AI career analysis pipeline (scenario generation, risk
analysis, what-if simulation, roadmap planning) using local embeddings and
deterministic rules against the curated career dataset. No LLM/API calls -
every response is computed fresh, in-process, in well under a second.
"""
from datetime import datetime, timezone
from typing import Dict

from .scenario_generator import scenario_generator
from .risk_fragility import risk_analyst
from .whatif_simulator import whatif_simulator
from .roadmap_planner import roadmap_planner


def orchestrate(profile: Dict) -> Dict:
    scenarios = scenario_generator(profile)
    risk = risk_analyst(scenarios)
    whatif = whatif_simulator(scenarios, profile)
    roadmap = roadmap_planner(scenarios[0], profile)

    return {
        "scenarios": scenarios,
        "risk_analysis": risk,
        "simulations": whatif,
        "roadmap": roadmap,
        "selected_scenario": _build_selected_scenario(scenarios[0], risk[0], profile),
        "summary": _build_summary(scenarios, risk),
        "computed_at": datetime.now(timezone.utc).isoformat(),
    }


def _build_selected_scenario(top_scenario: Dict, top_risk: Dict, profile: Dict) -> Dict:
    data = top_scenario["data"]
    deadline_weeks = profile.get("deadline_weeks", 12)

    return {
        "target_role": top_scenario["role"],
        "probability_of_success": round(top_scenario["match_score"] / 100, 2),
        "risk_level": top_risk["risk_level"],
        "market_outlook": data["growth_trend"],
        "time_to_achieve_months": round(deadline_weeks / 4.33, 1),
        "avg_salary_min": data["avg_salary_min"],
        "avg_salary_max": data["avg_salary_max"],
    }


def _build_summary(scenarios, risk) -> str:
    top = scenarios[0]
    top_risk = risk[0]
    return (
        f"Best match: {top['role']} ({top['match_score']}% fit, "
        f"{top_risk['risk_level']} risk). Evaluated {len(scenarios)} career "
        f"paths from the local dataset using embedding similarity."
    )


# Convenience alias matching the old public API name used elsewhere.
def analyze_career(profile: Dict, preferences: Dict = None) -> Dict:
    merged_profile = {**profile, **(preferences or {})}
    return orchestrate(merged_profile)
