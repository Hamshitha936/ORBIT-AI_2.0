"""
Database connection and session management for ORBIT AI.
Uses SQLAlchemy with PostgreSQL (production) or SQLite (development).
"""

import os
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from dotenv import load_dotenv

load_dotenv()

# Get database URL from environment variable
DATABASE_URL = os.getenv("DATABASE_URL", "")

# If no database URL or using SQLite fallback
if not DATABASE_URL or DATABASE_URL == "sqlite":
    # Use SQLite for development/testing
    DATABASE_URL = "sqlite:///./orbit_ai.db"
    print("[WARNING] No DATABASE_URL found. Using SQLite database (development mode)")
    print("   Setting: sqlite:///./orbit_ai.db")
    engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
else:
    # Handle Render/Heroku style postgres:// URLs
    if DATABASE_URL.startswith("postgres://"):
        DATABASE_URL = DATABASE_URL.replace("postgres://", "postgresql://", 1)
        print("[INFO] Converted legacy postgres:// to postgresql://")
    
    # Log connection attempt (sanitize password for logs)
    sanitized_url = DATABASE_URL.split("@")[-1] if "@" in DATABASE_URL else "local/unknown"
    print(f"[OK] Connecting to PostgreSQL database: ...@{sanitized_url}")
    engine = create_engine(DATABASE_URL)

# Create session factory
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Create declarative base for models
Base = declarative_base()


def get_db():
    """
    Dependency for FastAPI to get database session.
    Ensures proper cleanup after each request.
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

