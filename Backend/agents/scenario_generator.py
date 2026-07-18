"""
Scenario Generator - local computation only.

Embeds the student's stated interest/goal with a local sentence-transformer
model and ranks career_data.json entries by cosine similarity. No LLM calls.
"""
from typing import Dict, List

from services.local_embeddings import get_top_matches


def scenario_generator(profile: Dict) -> List[Dict]:
    interest = profile.get("area_of_interest", "")
    if isinstance(interest, list):
        interest = " ".join(interest)

    goal = profile.get("goal", "") or profile.get("goal_concern", "")
    query_text = f"{interest} {goal}".strip() or "technology"

    matches = get_top_matches(query_text, top_n=4)

    return [
        {
            "role": m["role"],
            "match_score": round(m["similarity"] * 100, 1),
            "data": m["entry"],
        }
        for m in matches
    ]
