"""
ORBIT AI Career Navigation - local computation pipeline.

All reasoning here is pure Python running against a curated local dataset
(backend/data/career_data.json) and a local sentence-transformer embedding
model. There are no external LLM/API calls in this package.

- scenario_generator: ranks career_data entries via local embedding similarity
- risk_analyst: derives risk score/level from dataset market_demand_score
- whatif_simulator: applies deterministic disruption multipliers
- roadmap_planner: paces required_skills against the student's deadline
- reroute: rebuilds the roadmap around unfinished skills
- orchestrate: runs the full pipeline and returns the combined result
"""

from .scenario_generator import scenario_generator
from .risk_fragility import risk_analyst
from .whatif_simulator import whatif_simulator
from .roadmap_planner import roadmap_planner
from .rerouting_agent import reroute
from .orchestrator import orchestrate, analyze_career

__all__ = [
    "scenario_generator",
    "risk_analyst",
    "whatif_simulator",
    "roadmap_planner",
    "reroute",
    "orchestrate",
    "analyze_career",
]
