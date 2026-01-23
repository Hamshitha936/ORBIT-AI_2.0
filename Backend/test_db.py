"""
Test script to diagnose database and auth issues.
Run this directly to see detailed error messages.
"""

import sys
sys.path.insert(0, '.')

from database import engine, Base, SessionLocal
from models import User, UserProfile
from auth import hash_password

print("=== Testing Database Connection ===")
try:
    # Test connection
    with engine.connect() as conn:
        print("✅ Database connection successful")
except Exception as e:
    print(f"❌ Database connection failed: {e}")
    sys.exit(1)

print("\n=== Creating Tables ===")
try:
    Base.metadata.create_all(bind=engine)
    print("✅ Tables created successfully")
except Exception as e:
    print(f"❌ Table creation failed: {e}")
    sys.exit(1)

print("\n=== Testing User Creation ===")
try:
    db = SessionLocal()
    
    # Check if test user exists and delete if so
    existing = db.query(User).filter(User.email == "test@debug.com").first()
    if existing:
        print("   Deleting existing test user...")
        if existing.profile:
            db.delete(existing.profile)
        db.delete(existing)
        db.commit()
    
    # Create new user
    print("   Creating user...")
    hashed_pw = hash_password("testpass123")
    new_user = User(email="test@debug.com", password_hash=hashed_pw)
    db.add(new_user)
    db.flush()
    print(f"   User ID: {new_user.id}")
    
    # Create profile
    print("   Creating profile...")
    new_profile = UserProfile(user_id=new_user.id)
    db.add(new_profile)
    
    db.commit()
    print("✅ User and profile created successfully!")
    
    # Verify
    user = db.query(User).filter(User.email == "test@debug.com").first()
    print(f"   Verified user: {user.email}, ID: {user.id}")
    print(f"   Profile linked: {user.profile is not None}")
    
    db.close()
    
except Exception as e:
    print(f"❌ User creation failed: {type(e).__name__}: {e}")
    import traceback
    traceback.print_exc()
    sys.exit(1)

print("\n=== All Tests Passed! ===")
