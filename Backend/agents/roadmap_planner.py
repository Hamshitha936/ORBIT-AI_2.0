"""
Roadmap Planner - local computation only.

Converts a scenario's required_skills into a week-paced roadmap based on the
student's deadline and available hours per week. No LLM calls.

Pacing model: each skill is assumed to need BASE_HOURS_PER_SKILL of study
time. At a given hours_per_week, that implies a "natural" number of weeks
to cover the whole skill list - more hours/week means fewer weeks needed,
so the roadmap genuinely compresses (skills bundle into shared weeks)
instead of just packing more hours into the same week count. deadline_weeks
is a hard ceiling: if the natural pace would run past it, skills are
compressed to fit exactly within the deadline instead.
"""
from typing import Dict, List

BASE_HOURS_PER_SKILL = 15


def _paced_week_ranges(num_skills: int, deadline_weeks: int, hours_per_week: int) -> List[tuple]:
    """Return [(start_week, end_week), ...] for num_skills, respecting both
    the natural pace implied by hours_per_week and the deadline_weeks ceiling."""
    deadline_weeks = max(1, deadline_weeks)
    hours_per_week = max(1, hours_per_week)

    natural_weeks_total = (num_skills * BASE_HOURS_PER_SKILL) / hours_per_week
    weeks_total = min(deadline_weeks, natural_weeks_total)
    weeks_per_skill = weeks_total / num_skills

    boundaries = [round(weeks_per_skill * k) for k in range(num_skills + 1)]

    ranges = []
    prev_end = 0
    for i in range(num_skills):
        end = max(1, boundaries[i + 1])
        start = max(prev_end, boundaries[i] + 1)
        if start > end:
            end = start
        ranges.append((start, end))
        prev_end = end
    return ranges


def roadmap_planner(top_scenario: Dict, profile: Dict) -> List[Dict]:
    skills = top_scenario["data"]["required_skills"]
    deadline_weeks = profile.get("deadline_weeks", 12)
    hours_per_week = profile.get("hours_per_week", 10)

    week_ranges = _paced_week_ranges(len(skills), deadline_weeks, hours_per_week)

    return [
        {
            "skill": skill,
            "week_range": f"Week {start}-{end}",
            "estimated_hours": (end - start + 1) * hours_per_week,
            "order_index": i,
        }
        for i, (skill, (start, end)) in enumerate(zip(skills, week_ranges))
    ]
