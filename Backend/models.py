"""
SQLAlchemy models for ORBIT AI user authentication.
Defines User and UserProfile database tables.
"""

import uuid
from datetime import datetime
from sqlalchemy import Column, String, Boolean, Integer, DateTime, ForeignKey, Text, JSON
from sqlalchemy.orm import relationship

from database import Base


def generate_uuid():
    """Generate a UUID string for use as primary key."""
    return str(uuid.uuid4())


class User(Base):
    """
    User authentication table.
    Stores email and hashed password only - never expose password_hash.
    """
    __tablename__ = "users"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    email = Column(Text, unique=True, nullable=False, index=True)
    password_hash = Column(Text, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationship to profile
    profile = relationship("UserProfile", back_populates="user", uselist=False)

    def __repr__(self):
        return f"<User {self.email}>"


class UserProfile(Base):
    """
    User profile information.
    Linked to User via foreign key.
    Contains all non-sensitive user data including academic profile.
    """
    __tablename__ = "user_profiles"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    user_id = Column(String(36), ForeignKey("users.id"), nullable=False, unique=True)
    
    # Basic Profile fields
    full_name = Column(Text, nullable=True)
    
    # Academic Profile fields
    education_level = Column(Text, nullable=True)  # School / Diploma / UG / PG
    institution_name = Column(Text, nullable=True)
    degree_or_program = Column(Text, nullable=True)
    department = Column(Text, nullable=True)
    current_semester_or_grade = Column(Text, nullable=True)
    passing_in_year = Column(Integer, nullable=True)
    passing_out_year = Column(Integer, nullable=True)
    
    # Academic Performance
    cgpa = Column(Text, nullable=True)
    grading_scale = Column(Text, nullable=True)  # e.g., "10", "4", "Percentage"
    
    # Arrear Information
    has_arrears = Column(Boolean, default=False)
    cleared_arrears_count = Column(Integer, nullable=True)
    standing_arrears_count = Column(Integer, nullable=True)
    standing_arrears_subjects = Column(Text, nullable=True)  # Comma-separated or JSON
    
    # Skills & Interests
    skills = Column(Text, nullable=True)  # JSON array stored as text
    area_of_interest = Column(Text, nullable=True)  # JSON array stored as text
    
    # Profile completion status
    profile_completed = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationship back to user
    user = relationship("User", back_populates="profile")

    def __repr__(self):
        return f"<UserProfile {self.full_name}>"


class LearningPath(Base):
    __tablename__ = "learning_paths"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    topic = Column(String, nullable=False)
    current_level = Column(String, nullable=False)  # beginner/intermediate/advanced
    learning_style = Column(String, nullable=False)  # visual/auditory/reading/kinesthetic
    hours_per_week = Column(Integer, nullable=False)
    goal = Column(String, nullable=False)
    deadline_weeks = Column(Integer, nullable=False)
    title = Column(String, nullable=True)
    status = Column(String, default="active")  # active/completed/archived
    career_context = Column(JSON, nullable=True)  # {avg_salary_range, demand_level, related_roles, top_skills}
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    milestones = relationship("Milestone", back_populates="path", cascade="all, delete-orphan")


class Milestone(Base):
    __tablename__ = "milestones"
    id = Column(Integer, primary_key=True, index=True)
    path_id = Column(Integer, ForeignKey("learning_paths.id"), nullable=False)
    order_index = Column(Integer, nullable=False)
    week_range = Column(String, nullable=False)
    title = Column(String, nullable=False)
    topics = Column(JSON, nullable=False)  # list[str]
    estimated_hours = Column(Integer, nullable=False)
    skills_gained = Column(JSON, nullable=False)  # list[str]
    resources = Column(JSON, nullable=False)  # list[{title, type, url}]
    is_completed = Column(Boolean, default=False)
    struggle_flagged = Column(Boolean, default=False)
    path = relationship("LearningPath", back_populates="milestones")

