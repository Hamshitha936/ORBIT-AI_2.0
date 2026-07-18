import sys
import os
import json
from fastapi.testclient import TestClient
from main import app
from database import engine, Base, get_db
from models import User
from auth import hash_password, create_access_token
from sqlalchemy.orm import Session

# Initialize DB
Base.metadata.create_all(bind=engine)

client = TestClient(app)

# Create a test user directly in DB
def get_db_session():
    db = next(get_db())
    return db

db = get_db_session()
test_email = "test@example.com"
user = db.query(User).filter(User.email == test_email).first()
if not user:
    user = User(email=test_email, password_hash=hash_password("password123"))
    db.add(user)
    db.commit()
    db.refresh(user)

# Generate JWT
access_token = create_access_token(data={"sub": user.id})
headers = {"Authorization": f"Bearer {access_token}"}

print("1. Testing POST /api/learning-path/generate...")
payload = {
    "topic": "FastAPI and React",
    "current_level": "beginner",
    "learning_style": "visual",
    "hours_per_week": 10,
    "goal": "Build a fullstack web app",
    "deadline_weeks": 4
}
response = client.post("/api/learning-path/generate", json=payload, headers=headers)
print("Status:", response.status_code)
if response.status_code != 200:
    print("Error:", response.text)
    sys.exit(1)

path_data = response.json()
print("Success! Generated Path:")
print(json.dumps(path_data, indent=2))

path_id = path_data["id"]
milestones = path_data["milestones"]
if not milestones:
    print("No milestones generated!")
    sys.exit(1)

milestone_id = milestones[0]["id"]

print(f"\n2. Testing PATCH /api/learning-path/{path_id}/milestone/{milestone_id}...")
patch_payload = {"is_completed": True, "struggle_flagged": False}
patch_resp = client.patch(f"/api/learning-path/{path_id}/milestone/{milestone_id}", json=patch_payload, headers=headers)
print("Status:", patch_resp.status_code)
print("Updated Milestone:", json.dumps(patch_resp.json(), indent=2))

print(f"\n3. Testing POST /api/learning-path/{path_id}/reroute...")
reroute_payload = {"struggle_reason": "I don't understand React hooks"}
reroute_resp = client.post(f"/api/learning-path/{path_id}/reroute", json=reroute_payload, headers=headers)
print("Status:", reroute_resp.status_code)
if reroute_resp.status_code != 200:
    print("Error:", reroute_resp.text)
    sys.exit(1)

reroute_data = reroute_resp.json()
print("Success! Rerouted Path:")
print(json.dumps(reroute_data, indent=2))
