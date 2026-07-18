from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import os
from career_engine import CareerEngine
from market_data import MarketData
from auth_routes import router as auth_router
from routes.orbit_routes import router as orbit_router
from routes.learning_path_routes import router as learning_path_router
from database import engine, Base

app = FastAPI(title="Career Navigation API", version="1.0.0")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize services
career_engine = CareerEngine()
market_data = MarketData()


# Create database tables on startup
@app.on_event("startup")
async def startup_event():
    """Create database tables if they don't exist."""
    Base.metadata.create_all(bind=engine)


# Include authentication routes
app.include_router(auth_router)
app.include_router(orbit_router)
app.include_router(learning_path_router)


class StudentProfile(BaseModel):
    name: str
    skills: List[str]
    cgpa: str
    interests: List[str]
    yearsToGraduation: str


class CareerDestination(BaseModel):
    id: str
    title: str
    demand: str
    growth: str


class RoadmapRequest(BaseModel):
    profile: StudentProfile
    destination: CareerDestination


class RerouteRequest(BaseModel):
    profile: StudentProfile
    destination: CareerDestination
    failedStep: int
    currentRoadmap: dict


class NavigationStep(BaseModel):
    step_number: int
    milestone: str
    actions: List[str]
    duration: str
    status: str


class RoadmapResponse(BaseModel):
    status: str
    route_summary: str
    navigation_steps: List[NavigationStep]
    alternative_detour: Optional[dict] = None


@app.get("/")
def root():
    return {"message": "Career Navigation API is running", "version": "1.0.0"}


@app.get("/api/health")
def health_check():
    return {"status": "healthy"}


@app.post("/api/generate-roadmap", response_model=RoadmapResponse)
async def generate_roadmap(request: RoadmapRequest):
    """Generate a personalized 5-step career roadmap based on student profile and destination."""
    try:
        # Get market trends for the destination role
        trends = market_data.get_trends_for_role(request.destination.id)
        
        # Generate roadmap using career engine
        roadmap = career_engine.generate_roadmap(
            profile=request.profile.dict(),
            destination=request.destination.dict(),
            market_trends=trends
        )
        
        return roadmap
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/reroute")
async def reroute_career_path(request: RerouteRequest):
    """Generate an alternative detour when a milestone fails."""
    try:
        # Get the failed step details
        failed_milestone = None
        for step in request.currentRoadmap.get("navigation_steps", []):
            if step.get("step_number") == request.failedStep:
                failed_milestone = step
                break
        
        if not failed_milestone:
            raise HTTPException(status_code=400, detail="Failed step not found in roadmap")
        
        # Generate detour using career engine
        detour = career_engine.generate_detour(
            profile=request.profile.dict(),
            destination=request.destination.dict(),
            failed_milestone=failed_milestone
        )
        
        return {"detour": detour}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/market-trends/{role_id}")
async def get_market_trends(role_id: str):
    """Get current market trends and skill demands for a specific role."""
    trends = market_data.get_trends_for_role(role_id)
    if not trends:
        raise HTTPException(status_code=404, detail="Role not found")
    return trends


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

