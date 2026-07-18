from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
import time
import logging

logger = logging.getLogger(__name__)
logging.basicConfig(level=logging.INFO, format='%(levelname)s: %(message)s')

from database import get_db
from models import User, LearningPath, Milestone
from schemas import (
    LearningPathGenerateRequest,
    LearningPathGeneratedContent,
    MilestoneUpdateRequest,
    RerouteRequest,
    MilestoneSchema
)
from auth import get_current_user
from services.learning_path_ai import generate_learning_path, reroute_learning_path, generate_career_context

router = APIRouter(prefix="/api/learning-path", tags=["Learning Path"])

@router.post("/generate")
def create_learning_path(
    request: LearningPathGenerateRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    start_time = time.time()
    logger.info(f"[LP_GENERATE_START] topic='{request.topic}' user_id='{current_user.id}'")
    
    try:
        # Call AI Service
        generated_content = generate_learning_path(request)
        
        # Save to database
        db_path = LearningPath(
            user_id=current_user.id,
            topic=request.topic,
            current_level=request.current_level,
            learning_style=request.learning_style,
            hours_per_week=request.hours_per_week,
            goal=request.goal,
            deadline_weeks=request.deadline_weeks,
            title=generated_content.title
        )
        db.add(db_path)
        db.commit()
        db.refresh(db_path)
        
        # Generate career context (non-blocking — if it fails, path still works)
        try:
            career_ctx = generate_career_context(request.topic)
            if career_ctx:
                db_path.career_context = career_ctx
                db.commit()
                db.refresh(db_path)
        except Exception:
            pass  # Career context is optional, don't fail the whole request
        
        # Add Milestones
        for idx, ms in enumerate(generated_content.milestones):
            db_ms = Milestone(
                path_id=db_path.id,
                order_index=idx,
                week_range=ms.week_range,
                title=ms.title,
                topics=ms.topics,
                estimated_hours=ms.estimated_hours,
                skills_gained=ms.skills_gained,
                resources=[r.dict() for r in ms.resources]
            )
            db.add(db_ms)
            
        db.commit()
        db.refresh(db_path)
        
        duration_ms = int((time.time() - start_time) * 1000)
        logger.info(f"[LP_GENERATE_SUCCESS] topic='{request.topic}' duration_ms={duration_ms} user_id='{current_user.id}' path_id={db_path.id}")
        
        # Return the full path
        return _format_path_response(db_path)
        
    except Exception as e:
        duration_ms = int((time.time() - start_time) * 1000)
        logger.error(f"[LP_GENERATE_ERROR] topic='{request.topic}' duration_ms={duration_ms} user_id='{current_user.id}' error='{str(e)}'")
        raise e


@router.get("/{path_id}")
def get_learning_path(
    path_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    path = db.query(LearningPath).filter(
        LearningPath.id == path_id, 
        LearningPath.user_id == current_user.id
    ).first()
    
    if not path:
        raise HTTPException(status_code=404, detail="Learning path not found")
        
    return _format_path_response(path)


@router.delete("/{path_id}")
def delete_learning_path(
    path_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    path = db.query(LearningPath).filter(
        LearningPath.id == path_id, 
        LearningPath.user_id == current_user.id
    ).first()
    
    if not path:
        raise HTTPException(status_code=404, detail="Learning path not found")
        
    db.delete(path)
    db.commit()
    
    return {"message": "Learning path deleted successfully"}


@router.get("/user/{user_id}")
def get_user_learning_paths(
    user_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to view these paths")
        
    paths = db.query(LearningPath).filter(
        LearningPath.user_id == user_id
    ).order_by(LearningPath.created_at.desc()).all()
    
    # Summary view, no milestones needed
    return [
        {
            "id": p.id,
            "title": p.title,
            "topic": p.topic,
            "goal": p.goal,
            "status": p.status,
            "deadline_weeks": p.deadline_weeks,
            "created_at": p.created_at,
            "completed_milestones": sum(1 for m in p.milestones if m.is_completed),
            "total_milestones": len(p.milestones)
        }
        for p in paths
    ]


@router.patch("/{path_id}/milestone/{milestone_id}")
def update_milestone(
    path_id: int,
    milestone_id: int,
    request: MilestoneUpdateRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    path = db.query(LearningPath).filter(
        LearningPath.id == path_id, 
        LearningPath.user_id == current_user.id
    ).first()
    
    if not path:
        raise HTTPException(status_code=404, detail="Learning path not found")
        
    milestone = db.query(Milestone).filter(
        Milestone.id == milestone_id,
        Milestone.path_id == path.id
    ).first()
    
    if not milestone:
        raise HTTPException(status_code=404, detail="Milestone not found")
        
    if request.is_completed is not None:
        milestone.is_completed = request.is_completed
    if request.struggle_flagged is not None:
        milestone.struggle_flagged = request.struggle_flagged
        
    db.commit()
    db.refresh(milestone)
    
    return milestone


@router.post("/{path_id}/reroute")
def reroute_path(
    path_id: int,
    request: RerouteRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    path = db.query(LearningPath).filter(
        LearningPath.id == path_id, 
        LearningPath.user_id == current_user.id
    ).first()
    
    if not path:
        raise HTTPException(status_code=404, detail="Learning path not found")
        
    milestones = sorted(path.milestones, key=lambda x: x.order_index)
    completed_milestones = [m for m in milestones if m.is_completed]
    
    # Find current/flagged milestone
    current_milestone = None
    for m in milestones:
        if not m.is_completed:
            current_milestone = m
            break
            
    if not current_milestone:
        raise HTTPException(status_code=400, detail="No incomplete milestones found to reroute from")
        
    # Call AI
    new_milestone_schemas = reroute_learning_path(path, completed_milestones, current_milestone, request.struggle_reason)
    
    # Delete old incomplete milestones
    for m in milestones:
        if not m.is_completed:
            db.delete(m)
            
    # Insert new ones
    start_index = len(completed_milestones)
    for idx, schema in enumerate(new_milestone_schemas):
        db_ms = Milestone(
            path_id=path.id,
            order_index=start_index + idx,
            week_range=schema.week_range,
            title=schema.title,
            topics=schema.topics,
            estimated_hours=schema.estimated_hours,
            skills_gained=schema.skills_gained,
            resources=[r.dict() for r in schema.resources]
        )
        db.add(db_ms)
        
    db.commit()
    db.refresh(path)
    
    return _format_path_response(path)


@router.get("/{path_id}/export")
def export_learning_path(
    path_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    path = db.query(LearningPath).filter(
        LearningPath.id == path_id, 
        LearningPath.user_id == current_user.id
    ).first()
    
    if not path:
        raise HTTPException(status_code=404, detail="Learning path not found")
        
    return _format_path_response(path)


def _format_path_response(path: LearningPath):
    milestones = sorted(path.milestones, key=lambda x: x.order_index)
    return {
        "id": path.id,
        "title": path.title,
        "topic": path.topic,
        "goal": path.goal,
        "current_level": path.current_level,
        "learning_style": path.learning_style,
        "hours_per_week": path.hours_per_week,
        "deadline_weeks": path.deadline_weeks,
        "status": path.status,
        "career_context": path.career_context,
        "created_at": path.created_at,
        "milestones": [
            {
                "id": m.id,
                "order_index": m.order_index,
                "week_range": m.week_range,
                "title": m.title,
                "topics": m.topics,
                "estimated_hours": m.estimated_hours,
                "skills_gained": m.skills_gained,
                "resources": m.resources,
                "is_completed": m.is_completed,
                "struggle_flagged": m.struggle_flagged
            }
            for m in milestones
        ]
    }
