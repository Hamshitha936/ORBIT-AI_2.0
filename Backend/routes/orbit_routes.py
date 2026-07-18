"""
ORBIT AI - Career Navigation API Routes

Backed entirely by local computation (agents.orchestrate): a local
sentence-transformer embedding model matched against a curated career
dataset, plus deterministic risk/simulation/roadmap rules. No external
LLM/API calls happen in this route.
"""
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional, Dict, Any

from agents import orchestrate, reroute

router = APIRouter(prefix="/api/orbit", tags=["ORBIT AI"])


class StudentProfile(BaseModel):
    name: Optional[str] = "Student"
    skills: List[str] = []
    cgpa: str = "8.0"
    area_of_interest: List[str]
    passing_out_year: Optional[int] = None
    goal: Optional[str] = ""
    hours_per_week: Optional[int] = 10
    deadline_weeks: Optional[int] = 12


class Preferences(BaseModel):
    pace: Optional[str] = "normal"
    risk_tolerance: Optional[str] = "medium"


class CareerAnalysisRequest(BaseModel):
    profile: StudentProfile
    preferences: Optional[Preferences] = None


class RerouteRequest(BaseModel):
    current_roadmap: List[Dict[str, Any]]
    completed_skills: List[str] = []
    profile: StudentProfile
    struggle_reason: str = ""


@router.post("/analyze")
async def analyze_career_path(request: CareerAnalysisRequest):
    """
    Run the full local ORBIT AI career analysis pipeline:
    scenario generation -> risk analysis -> what-if simulation -> roadmap.

    Purely local computation - responds in well under a second, no caching,
    fresh embedding + rule computation on every call.
    """
    try:
        profile = request.profile.dict()
        result = orchestrate(profile)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/reroute")
async def reroute_path(request: RerouteRequest):
    """
    Rebuild the roadmap around skills not yet completed, slowing pace to
    account for a reported struggle. Local computation only.
    """
    try:
        profile = request.profile.dict()
        new_roadmap = reroute(
            request.current_roadmap,
            request.completed_skills,
            profile,
            request.struggle_reason,
        )
        return {"roadmap": new_roadmap}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
