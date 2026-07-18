"""
What-If Simulator - local computation only.

Applies deterministic multipliers to each scenario's market demand score to
model disruptions (market shift, skill delay, academic setback). No LLM calls.
"""
from typing import Dict, List


DISRUPTIONS = {
    "market_shift": 0.85,
    "skill_delay": 0.95,
    "academic_setback": 0.90,
}


def whatif_simulator(scenarios: List[Dict], profile: Dict) -> Dict:
    results = {}
    for name, multiplier in DISRUPTIONS.items():
        results[name] = [
            {
                "role": s["role"],
                "original_score": s["match_score"],
                "adjusted_score": round(s["data"]["market_demand_score"] * multiplier * 100, 1),
            }
            for s in scenarios
        ]
    return results
