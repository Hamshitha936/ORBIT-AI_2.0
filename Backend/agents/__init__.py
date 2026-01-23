"""
ORBIT AI Multi-Agent System

This package contains all the AI agents for career navigation:
- ScenarioGeneratorAgent: Generates career futures
- RiskFragilityAgent: Evaluates risks
- WhatIfSimulatorAgent: Tests counterfactuals
- RoadmapPlannerAgent: Creates roadmaps
- ReRoutingAgent: Monitors and adjusts
- AgentOrchestrator: Coordinates all agents
"""

from .base_agent import BaseAgent, AgentMessage
from .scenario_generator import ScenarioGeneratorAgent
from .risk_fragility import RiskFragilityAgent
from .whatif_simulator import WhatIfSimulatorAgent
from .roadmap_planner import RoadmapPlannerAgent
from .rerouting_agent import ReRoutingAgent
from .orchestrator import AgentOrchestrator, analyze_career

__all__ = [
    "BaseAgent",
    "AgentMessage",
    "ScenarioGeneratorAgent",
    "RiskFragilityAgent",
    "WhatIfSimulatorAgent",
    "RoadmapPlannerAgent",
    "ReRoutingAgent",
    "AgentOrchestrator",
    "analyze_career"
]
