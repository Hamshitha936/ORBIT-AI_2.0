"""
Risk & Fragility Analyst - local computation only.

Derives a risk score/level for each scenario purely from the career
dataset's market_demand_score and risk_factors. No LLM calls.
"""
from typing import Dict, List


def risk_analyst(scenarios: List[Dict]) -> List[Dict]:
    results = []
    for s in scenarios:
        demand = s["data"]["market_demand_score"]
        risk_score = round((1 - demand) * 100, 1)
        risk_level = "low" if demand > 0.7 else "medium" if demand > 0.4 else "high"
        results.append({
            "role": s["role"],
            "risk_score": risk_score,
            "risk_level": risk_level,
            "factors": s["data"]["risk_factors"],
        })
    return results
