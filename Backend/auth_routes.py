"""
Authentication routes for ORBIT AI.
Handles signup, login, profile management, and logout.
"""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

from database import get_db
from models import User, UserProfile
from schemas import (
    UserCreate, UserLogin, UserProfileUpdate, AcademicProfileSubmit,
    UserProfileResponse, TokenResponse, MessageResponse
)
import json
from auth import hash_password, verify_password, create_access_token, get_current_user

router = APIRouter(prefix="/api/auth", tags=["Authentication"])


# ============ Signup ============

@router.post("/signup", response_model=MessageResponse, status_code=status.HTTP_201_CREATED)
async def signup(user_data: UserCreate, db: Session = Depends(get_db)):
    """
    Register a new user.
    
    - Creates user with hashed password
    - Creates linked empty profile
    - Returns success message
    """
    # Check if email already exists
    existing_user = db.query(User).filter(User.email == user_data.email).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    try:
        # Create user with hashed password
        hashed_pw = hash_password(user_data.password)
        new_user = User(
            email=user_data.email,
            password_hash=hashed_pw
        )
        db.add(new_user)
        db.flush()  # Get the user ID before creating profile
        
        # Create empty profile linked to user
        new_profile = UserProfile(user_id=new_user.id)
        db.add(new_profile)
        
        db.commit()
        
        return MessageResponse(
            message="User created successfully",
            profile_completed=False
        )
    
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    except Exception as e:
        db.rollback()
        print(f"[WARNING] Signup error: {type(e).__name__}: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to create user: {str(e)}"
        )


# ============ Login ============

@router.post("/login", response_model=TokenResponse)
async def login(user_data: UserLogin, db: Session = Depends(get_db)):
    """
    Authenticate user and return JWT token.
    
    - Verifies email exists
    - Verifies password hash
    - Returns access token and profile status
    """
    # Find user by email
    user = db.query(User).filter(User.email == user_data.email).first()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )
    
    # Verify password
    if not verify_password(user_data.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )
    
    # Get profile completion status
    profile_completed = False
    if user.profile:
        profile_completed = user.profile.profile_completed
    
    # Create access token
    access_token = create_access_token(data={"sub": str(user.id)})
    
    return TokenResponse(
        access_token=access_token,
        token_type="bearer",
        profile_completed=profile_completed
    )


# ============ Get Current User Profile ============

@router.get("/me", response_model=UserProfileResponse)
async def get_me(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Get current authenticated user's profile.
    
    - Requires valid JWT token
    - Returns safe profile fields only (no password)
    """
    profile = current_user.profile
    
    return UserProfileResponse(
        id=current_user.id,
        email=current_user.email,
        full_name=profile.full_name if profile else None,
        education_level=profile.education_level if profile else None,
        institution_name=profile.institution_name if profile else None,
        department=profile.department if profile else None,
        current_semester_or_grade=profile.current_semester_or_grade if profile else None,
        passing_in_year=profile.passing_in_year if profile else None,
        passing_out_year=profile.passing_out_year if profile else None,
        profile_completed=profile.profile_completed if profile else False,
        created_at=profile.created_at if profile else None
    )


# ============ Update Profile ============

@router.put("/profile", response_model=UserProfileResponse)
async def update_profile(
    profile_data: UserProfileUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Update current user's profile.
    
    - Requires valid JWT token
    - Updates only provided fields
    - Returns updated profile
    """
    profile = current_user.profile
    
    if not profile:
        # Create profile if doesn't exist (shouldn't happen normally)
        profile = UserProfile(user_id=current_user.id)
        db.add(profile)
    
    # Update only provided fields
    update_data = profile_data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(profile, field, value)
    
    db.commit()
    db.refresh(profile)
    
    return UserProfileResponse(
        id=current_user.id,
        email=current_user.email,
        full_name=profile.full_name,
        education_level=profile.education_level,
        college_name=profile.college_name,
        current_semester=profile.current_semester,
        passing_in_year=profile.passing_in_year,
        passing_out_year=profile.passing_out_year,
        profile_completed=profile.profile_completed,
        created_at=profile.created_at
    )


# ============ Academic Profile Submission ============

def build_profile_response(user: User, profile: UserProfile) -> UserProfileResponse:
    """Helper to build UserProfileResponse from profile model."""
    # Parse JSON arrays if stored as strings
    skills_list = None
    if profile.skills:
        try:
            skills_list = json.loads(profile.skills) if isinstance(profile.skills, str) else profile.skills
        except:
            skills_list = [profile.skills]
    
    interests_list = None
    if profile.area_of_interest:
        try:
            interests_list = json.loads(profile.area_of_interest) if isinstance(profile.area_of_interest, str) else profile.area_of_interest
        except:
            interests_list = [profile.area_of_interest]
    
    return UserProfileResponse(
        id=user.id,
        email=user.email,
        full_name=profile.full_name,
        education_level=profile.education_level,
        institution_name=profile.institution_name,
        degree_or_program=profile.degree_or_program,
        department=profile.department,
        current_semester_or_grade=profile.current_semester_or_grade,
        passing_in_year=profile.passing_in_year,
        passing_out_year=profile.passing_out_year,
        cgpa=profile.cgpa,
        grading_scale=profile.grading_scale,
        has_arrears=profile.has_arrears or False,
        cleared_arrears_count=profile.cleared_arrears_count,
        standing_arrears_count=profile.standing_arrears_count,
        standing_arrears_subjects=profile.standing_arrears_subjects,
        skills=skills_list,
        area_of_interest=interests_list,
        profile_completed=profile.profile_completed,
        created_at=profile.created_at
    )


@router.post("/academic-profile", response_model=UserProfileResponse)
async def submit_academic_profile(
    profile_data: AcademicProfileSubmit,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Submit academic profile (Step 2 of onboarding).
    
    - Saves all academic data
    - Validates required fields
    - Sets profile_completed = true if all mandatory fields present
    - Returns updated profile
    """
    profile = current_user.profile
    
    if not profile:
        profile = UserProfile(user_id=current_user.id)
        db.add(profile)
    
    # Update all fields from the submission
    profile.full_name = profile_data.full_name or profile.full_name
    profile.education_level = profile_data.education_level
    profile.institution_name = profile_data.institution_name
    profile.degree_or_program = profile_data.degree_or_program
    profile.department = profile_data.department
    profile.current_semester_or_grade = profile_data.current_semester_or_grade
    profile.passing_in_year = profile_data.passing_in_year
    profile.passing_out_year = profile_data.passing_out_year
    
    # Academic performance
    profile.cgpa = profile_data.cgpa
    profile.grading_scale = profile_data.grading_scale
    
    # Arrear information
    profile.has_arrears = profile_data.has_arrears
    if profile_data.has_arrears:
        profile.cleared_arrears_count = profile_data.cleared_arrears_count
        profile.standing_arrears_count = profile_data.standing_arrears_count
        profile.standing_arrears_subjects = profile_data.standing_arrears_subjects
    else:
        profile.cleared_arrears_count = None
        profile.standing_arrears_count = None
        profile.standing_arrears_subjects = None
    
    # Skills & Interests (store as JSON strings)
    if profile_data.skills:
        profile.skills = json.dumps(profile_data.skills)
    if profile_data.area_of_interest:
        profile.area_of_interest = json.dumps(profile_data.area_of_interest)
    
    # Check if profile is complete (all mandatory fields present)
    is_complete = all([
        profile.education_level,
        profile.institution_name,
        profile.cgpa,
        profile.area_of_interest
    ])
    
    profile.profile_completed = is_complete
    
    db.commit()
    db.refresh(profile)
    
    return build_profile_response(current_user, profile)


# ============ Logout ============

@router.post("/logout", response_model=MessageResponse)
async def logout(current_user: User = Depends(get_current_user)):
    """
    Logout user.
    
    - Client should remove the token from storage
    - Server-side: This endpoint validates the token is still valid
    - No data is deleted
    
    Note: JWT tokens are stateless, so actual invalidation
    happens client-side by removing the token.
    """
    return MessageResponse(message="Logged out successfully")
