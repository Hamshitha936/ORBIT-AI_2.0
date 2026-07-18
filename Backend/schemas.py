"""
Pydantic schemas for request/response validation.
Ensures proper data validation and safe response formatting.
"""

from typing import Optional, List, Literal
from pydantic import BaseModel, EmailStr, Field
from datetime import datetime


# ============ Auth Request Schemas ============

class UserCreate(BaseModel):
    """Schema for user signup request."""
    email: EmailStr
    password: str = Field(..., min_length=6, description="Password must be at least 6 characters")


class UserLogin(BaseModel):
    """Schema for user login request."""
    email: EmailStr
    password: str


# ============ Profile Schemas ============

class UserProfileUpdate(BaseModel):
    """Schema for updating basic user profile."""
    full_name: Optional[str] = None
    education_level: Optional[str] = None
    profile_completed: Optional[bool] = None


class AcademicProfileSubmit(BaseModel):
    """Schema for submitting academic profile (Step 2 of onboarding)."""
    # Basic info (from step 1)
    full_name: Optional[str] = None
    
    # Academic fields (required for profile completion)
    education_level: str = Field(..., description="School / Diploma / UG / PG")
    institution_name: str = Field(..., min_length=2, description="Institution name")
    degree_or_program: Optional[str] = None
    department: Optional[str] = None
    current_semester_or_grade: Optional[str] = None
    passing_in_year: Optional[int] = Field(None, ge=2000, le=2040)
    passing_out_year: Optional[int] = Field(None, ge=2000, le=2040)
    
    # Academic performance (required)
    cgpa: str = Field(..., description="CGPA or grade")
    grading_scale: Optional[str] = Field(None, description="e.g., 10, 4, Percentage")
    
    # Arrear information
    has_arrears: bool = False
    cleared_arrears_count: Optional[int] = Field(None, ge=0)
    standing_arrears_count: Optional[int] = Field(None, ge=0)
    standing_arrears_subjects: Optional[str] = None
    
    # Skills & Interests (required)
    skills: Optional[List[str]] = None
    area_of_interest: List[str] = Field(..., min_length=1, description="At least one area of interest")


class UserProfileResponse(BaseModel):
    """Safe profile response - never includes password."""
    id: str
    email: str
    full_name: Optional[str] = None
    
    # Academic fields
    education_level: Optional[str] = None
    institution_name: Optional[str] = None
    degree_or_program: Optional[str] = None
    department: Optional[str] = None
    current_semester_or_grade: Optional[str] = None
    passing_in_year: Optional[int] = None
    passing_out_year: Optional[int] = None
    
    # Performance
    cgpa: Optional[str] = None
    grading_scale: Optional[str] = None
    
    # Arrears
    has_arrears: bool = False
    cleared_arrears_count: Optional[int] = None
    standing_arrears_count: Optional[int] = None
    standing_arrears_subjects: Optional[str] = None
    
    # Skills & Interests
    skills: Optional[List[str]] = None
    area_of_interest: Optional[List[str]] = None
    
    # Status
    profile_completed: bool = False
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True


# ============ Auth Response Schemas ============

class TokenResponse(BaseModel):
    """JWT token response after successful login."""
    access_token: str
    token_type: str = "bearer"
    profile_completed: bool = False


class MessageResponse(BaseModel):
    """Generic message response."""
    message: str
    profile_completed: Optional[bool] = None


class ErrorResponse(BaseModel):
    """Error response format."""
    detail: str


# ============ Learning Path Schemas ============

class ResourceSchema(BaseModel):
    search_query: Optional[str] = None
    title: str = ""
    type: Literal["video", "article", "course", "docs", "book"]
    url: str = ""

class MilestoneSchema(BaseModel):
    week_range: str
    title: str
    topics: list[str]
    estimated_hours: int
    skills_gained: list[str]
    resources: list[ResourceSchema]

class LearningPathGenerateRequest(BaseModel):
    topic: str
    current_level: Literal["beginner", "intermediate", "advanced"]
    learning_style: Literal["visual", "auditory", "reading", "kinesthetic"]
    hours_per_week: int
    goal: str
    deadline_weeks: int

class LearningPathGeneratedContent(BaseModel):
    title: str
    total_weeks: int
    milestones: list[MilestoneSchema]

class MilestoneUpdateRequest(BaseModel):
    is_completed: bool | None = None
    struggle_flagged: bool | None = None

class RerouteRequest(BaseModel):
    struggle_reason: str

