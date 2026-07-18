"""
Re-Routing Agent - local computation only.

Rebuilds the remaining roadmap around skills not yet completed, slowing the
effective pace by 20% (simulating reduced weekly output while struggling)
via the same hours-aware pacing model used by roadmap_planner. No LLM calls.
"""
from typing import Dict, List

from .roadmap_planner import _paced_week_ranges


def reroute(current_roadmap: List[Dict], completed_skills: List[str],
            profile: Dict, struggle_reason: str) -> List[Dict]:
    remaining_skills = [
        step["skill"] for step in current_roadmap
        if step["skill"] not in completed_skills
    ]
    if not remaining_skills:
        return []

    deadline_weeks = profile.get("deadline_weeks", 12)
    hours_per_week = profile.get("hours_per_week", 10)
    slowed_hours_per_week = max(1, hours_per_week / 1.2)

    week_ranges = _paced_week_ranges(len(remaining_skills), deadline_weeks, slowed_hours_per_week)

    return [
        {
            "skill": skill,
            "week_range": f"Week {start}-{end}",
            "estimated_hours": round((end - start + 1) * hours_per_week),
            "order_index": i,
        }
        for i, (skill, (start, end)) in enumerate(zip(remaining_skills, week_ranges))
    ]
