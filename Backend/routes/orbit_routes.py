"""
ORBIT AI - Career Navigation API Routes
Routes for the multi-agent career navigation system.
"""
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional, Dict, Any

from agents import AgentOrchestrator, analyze_career

router = APIRouter(prefix="/api/orbit", tags=["ORBIT AI"])

# Initialize orchestrator
orchestrator = AgentOrchestrator()


# Request/Response Models
class StudentProfile(BaseModel):
    name: Optional[str] = "Student"
    skills: List[str]
    cgpa: str
    area_of_interest: List[str]
    passing_out_year: int


class Preferences(BaseModel):
    pace: Optional[str] = "normal"  # normal, accelerated, relaxed
    risk_tolerance: Optional[str] = "medium"  # low, medium, high


class CareerAnalysisRequest(BaseModel):
    profile: StudentProfile
    preferences: Optional[Preferences] = None


class ProgressUpdate(BaseModel):
    completed_steps: List[int]
    current_step: int
    time_spent_weeks: Optional[int] = 0


class SignalData(BaseModel):
    stuck_on_skill: Optional[str] = None
    time_variance_weeks: Optional[int] = 0
    market_alerts: Optional[List[str]] = []


class ProgressCheckRequest(BaseModel):
    roadmap: Dict[str, Any]
    progress: ProgressUpdate
    signals: Optional[SignalData] = None
    profile: Optional[StudentProfile] = None


class SimulationRequest(BaseModel):
    scenario: Dict[str, Any]
    profile: StudentProfile
    simulation_type: str  # skill_delay, market_shift, academic_setback, etc.


class RoadmapRequest(BaseModel):
    scenario: Dict[str, Any]
    profile: StudentProfile
    preferences: Optional[Preferences] = None


# API Endpoints

@router.post("/analyze")
async def analyze_career_path(request: CareerAnalysisRequest):
    """
    Run full career analysis with all agents.
    
    This endpoint:
    1. Generates multiple career scenarios
    2. Analyzes risks for each scenario
    3. Runs what-if simulations
    4. Creates a detailed roadmap for the best scenario
    """
    try:
        profile = request.profile.dict()
        preferences = request.preferences.dict() if request.preferences else {}
        
        result = orchestrator.generate_career_analysis(profile, preferences)
        
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/scenarios")
async def generate_scenarios(request: CareerAnalysisRequest):
    """
    Generate career scenarios only (without full analysis).
    Faster endpoint for exploring possibilities.
    """
    try:
        profile = request.profile.dict()
        preferences = request.preferences.dict() if request.preferences else {}
        
        result = orchestrator.agents["scenario_generator"].analyze({
            "profile": profile,
            "preferences": preferences
        })
        
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/risk-analysis")
async def analyze_risks(scenarios: List[Dict[str, Any]], 
                       profile: StudentProfile):
    """
    Analyze risks for given scenarios.
    """
    try:
        result = orchestrator.agents["risk_analyzer"].analyze({
            "scenarios": scenarios,
            "profile": profile.dict()
        })
        
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/simulate")
async def run_simulation(request: SimulationRequest):
    """
    Run a what-if simulation for a specific scenario.
    
    Simulation types:
    - skill_delay: What if key skill learning is delayed
    - market_shift: What if market demand changes
    - academic_setback: What if GPA drops
    - internship_miss: What if internship is missed
    - economy_downturn: What if recession hits
    """
    try:
        result = orchestrator.simulate_scenario(
            request.scenario,
            request.profile.dict(),
            request.simulation_type
        )
        
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/roadmap")
async def generate_roadmap(request: RoadmapRequest):
    """
    Generate a detailed roadmap for a specific scenario.
    """
    try:
        preferences = request.preferences.dict() if request.preferences else {}
        
        result = orchestrator.regenerate_roadmap(
            request.scenario,
            request.profile.dict(),
            preferences
        )
        
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/check-progress")
async def check_progress(request: ProgressCheckRequest):
    """
    Check current progress and get re-routing recommendations.
    
    Returns:
    - Whether re-routing is needed
    - Progress analysis
    - Alternative paths if stuck
    """
    try:
        signals = request.signals.dict() if request.signals else {}
        profile = request.profile.dict() if request.profile else {}
        
        result = orchestrator.check_progress(
            request.roadmap,
            request.progress.dict(),
            signals,
            profile
        )
        
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/micro-actions")
async def get_micro_actions(roadmap: Dict[str, Any], 
                           progress: ProgressUpdate):
    """
    Get micro-actions for mobile GPS experience.
    Small, actionable tasks for daily progress.
    """
    try:
        actions = orchestrator.get_micro_actions(
            roadmap,
            progress.dict()
        )
        
        return {"micro_actions": actions}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/agents")
async def list_agents():
    """
    List all available agents and their descriptions.
    """
    agents = []
    for name, agent in orchestrator.agents.items():
        agents.append({
            "id": name,
            "name": agent.name,
            "description": agent.description
        })
    
    return {"agents": agents}


@router.get("/reasoning")
async def get_agent_reasoning():
    """
    Get reasoning traces from all agents.
    Useful for explainability and debugging.
    """
    return {"reasoning": orchestrator.get_agent_reasoning()}
