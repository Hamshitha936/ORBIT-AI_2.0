from agents import orchestrate

print("==================================================")
print("TEST 1: Machine Learning Interest")
print("==================================================")
ml_profile = {
    "name": "Test User ML",
    "skills": ["python", "statistics"],
    "cgpa": "8.5",
    "area_of_interest": ["Machine Learning", "Artificial Intelligence"],
    "hours_per_week": 10,
    "deadline_weeks": 12,
}
ml_result = orchestrate(ml_profile)
print("\n[ML] TOP SCENARIO:")
print(ml_result["selected_scenario"]["target_role"])
print("\n[ML] RISK ANALYSIS:")
print(ml_result["risk_analysis"][0])
print("\n[ML] ROADMAP STEPS:")
for step in ml_result["roadmap"]:
    print(f" - {step['skill']} ({step['week_range']})")
print("\n[ML] computed_at:", ml_result["computed_at"])

print("\n\n==================================================")
print("TEST 2: Digital Marketing Interest")
print("==================================================")
marketing_profile = {
    "name": "Test User Marketing",
    "skills": [],
    "cgpa": "8.5",
    "area_of_interest": ["Digital Marketing"],
    "hours_per_week": 10,
    "deadline_weeks": 12,
}
marketing_result = orchestrate(marketing_profile)
print("\n[MARKETING] TOP SCENARIO:")
print(marketing_result["selected_scenario"]["target_role"])
print("\n[MARKETING] RISK ANALYSIS:")
print(marketing_result["risk_analysis"][0])
print("\n[MARKETING] ROADMAP STEPS:")
for step in marketing_result["roadmap"]:
    print(f" - {step['skill']} ({step['week_range']})")
print("\n[MARKETING] computed_at:", marketing_result["computed_at"])
