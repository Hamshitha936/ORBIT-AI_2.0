import asyncio
from agents.orchestrator import AgentOrchestrator

async def run_tests():
    orchestrator = AgentOrchestrator()
    
    print("==================================================")
    print("TEST 1: Machine Learning Interest")
    print("==================================================")
    ml_profile = {
        "name": "Test User ML",
        "skills": ["python", "statistics"],
        "cgpa": "8.5",
        "area_of_interest": ["Machine Learning", "Artificial Intelligence"],
        "passing_out_year": 2026
    }
    ml_result = orchestrator.generate_career_analysis(ml_profile, {"risk_tolerance": "medium"})
    print("\n[ML] TOP SCENARIO:")
    print(ml_result["selected_scenario"]["target_role"])
    print("\n[ML] RISK SUMMARY:")
    print(ml_result["risk_analysis"]["summary"])
    print("\n[ML] ROADMAP STEPS:")
    for step in ml_result.get("roadmap", {}).get("steps", [])[:3]:
        print(f" - {step['milestone']}")
        
    print("\n\n==================================================")
    print("TEST 2: Civil Engineering Interest")
    print("==================================================")
    civil_profile = {
        "name": "Test User Civil",
        "skills": ["autocad", "math"],
        "cgpa": "8.5",
        "area_of_interest": ["Civil Engineering", "Construction Management"],
        "passing_out_year": 2026
    }
    civil_result = orchestrator.generate_career_analysis(civil_profile, {"risk_tolerance": "medium"})
    print("\n[CIVIL] TOP SCENARIO:")
    print(civil_result["selected_scenario"]["target_role"])
    print("\n[CIVIL] RISK SUMMARY:")
    print(civil_result["risk_analysis"]["summary"])
    print("\n[CIVIL] ROADMAP STEPS:")
    for step in civil_result.get("roadmap", {}).get("steps", [])[:3]:
        print(f" - {step['milestone']}")

if __name__ == "__main__":
    asyncio.run(run_tests())
