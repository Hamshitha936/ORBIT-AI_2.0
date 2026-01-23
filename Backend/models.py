"""
SQLAlchemy models for ORBIT AI user authentication.
Defines User and UserProfile database tables.
"""

import uuid
from datetime import datetime
from sqlalchemy import Column, String, Boolean, Integer, DateTime, ForeignKey, Text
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

