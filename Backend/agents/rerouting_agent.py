"""
Re-Routing Agent - Monitors changes and dynamically updates roadmaps before failure occurs.
"""
from typing import Dict, List
from .base_agent import BaseAgent
from .mock_data import (
    SKILL_GRAPH, CAREER_ROLES, MARKET_TRENDS,
    get_skill_by_id, get_role_by_id, calculate_skill_gap
)


class ReRoutingAgent(BaseAgent):
    """
    Monitors progress and external signals to dynamically update roadmaps.
    Triggers re-routing before failure occurs by:
    - Detecting progress deviations
    - Monitoring market changes
    - Identifying skill acquisition struggles
    - Suggesting alternative paths
    """
    
    def __init__(self):
        super().__init__(
            name="Re-Routing Navigator",
            description="Monitors changes and dynamically updates roadmaps before failure"
        )
    
    def analyze(self, context: Dict) -> Dict:
        """
        Analyze current progress and suggest re-routing if needed.
        
        Args:
            context: {
                "current_roadmap": {...roadmap data...},
                "progress": {"completed_steps": [1, 2], "current_step": 3},
                "signals": {
                    "stuck_on_skill": "react",
                    "time_variance_weeks": 2,
                    "market_alerts": []
                },
                "profile": {...}
            }
        """
        roadmap = context.get("current_roadmap", {})
        progress = context.get("progress", {})
        signals = context.get("signals", {})
        profile = context.get("profile", {})
        
        if not roadmap:
            return {
                "status": "error",
                "agent": self.name,
                "message": "No roadmap provided for monitoring"
            }
        
        # Analyze different aspects
        progress_analysis = self._analyze_progress(roadmap, progress)
        market_analysis = self._analyze_market_signals(roadmap, signals)
        skill_analysis = self._analyze_skill_struggles(signals, profile)
        
        # Determine if re-routing is needed
        reroute_needed = self._should_reroute(
            progress_analysis, market_analysis, skill_analysis
        )
        
        result = {
            "status": "success",
            "agent": self.name,
            "reroute_needed": reroute_needed["needed"],
            "urgency": reroute_needed["urgency"],
            "analysis": {
                "progress": progress_analysis,
                "market": market_analysis,
                "skills": skill_analysis
            }
        }
        
        if reroute_needed["needed"]:
            result["reroute_options"] = self._generate_reroute_options(
                roadmap, progress, signals, profile
            )
            result["recommended_action"] = self._recommend_action(result["reroute_options"])
        else:
            result["status_message"] = "On track - no re-routing needed"
            result["encouragement"] = self._generate_encouragement(progress)
        
        return result
    
    def _analyze_progress(self, roadmap: Dict, progress: Dict) -> Dict:
        """Analyze progress against the roadmap timeline."""
        completed = set(progress.get("completed_steps", []))
        current_step = progress.get("current_step", 1)
        time_spent_weeks = progress.get("time_spent_weeks", 0)
        
        steps = roadmap.get("steps", [])
        
        # Calculate expected progress
        expected_weeks = sum(
            s["duration_weeks"] for s in steps[:current_step]
        )
        
        # Calculate variance
        variance = time_spent_weeks - expected_weeks
        variance_percent = (variance / max(expected_weeks, 1)) * 100
        
        # Determine status
        if variance_percent > 30:
            status = "behind"
            severity = "high"
        elif variance_percent > 15:
            status = "slightly_behind"
            severity = "medium"
        elif variance_percent < -10:
            status = "ahead"
            severity = "none"
        else:
            status = "on_track"
            severity = "none"
        
        return {
            "status": status,
            "severity": severity,
            "variance_weeks": variance,
            "variance_percent": round(variance_percent, 1),
            "completed_steps": len(completed),
            "total_steps": len(steps),
            "current_step": current_step,
            "explanation": self._explain_progress_status(status, variance)
        }
    
    def _analyze_market_signals(self, roadmap: Dict, signals: Dict) -> Dict:
        """Analyze market changes that might affect the roadmap."""
        market_alerts = signals.get("market_alerts", [])
        role_id = roadmap.get("role_id", "fullstack")
        role_data = get_role_by_id(role_id)
        
        # Check current market conditions
        category_map = {
            "ml-engineer": "ai-ml",
            "data-scientist": "ai-ml",
            "devops": "cloud",
            "cybersecurity": "security",
            "frontend": "frontend",
            "backend": "backend",
            "fullstack": "backend"
        }
        
        category = category_map.get(role_id, "backend")
        market_data = MARKET_TRENDS.get(category, {})
        
        # Analyze trend
        trend = market_data.get("trend", "stable")
        emerging = market_data.get("emerging_technologies", [])
        
        impact = "none"
        recommendations = []
        
        if trend == "declining":
            impact = "high"
            recommendations.append("Consider pivoting to related growing field")
        elif market_alerts:
            impact = "medium"
            for alert in market_alerts:
                recommendations.append(f"Monitor: {alert}")
        
        # Check if emerging tech should be added
        current_skills = set(s.get("skills_covered", []) 
                           for s in roadmap.get("steps", []))
        
        return {
            "market_trend": trend,
            "impact": impact,
            "emerging_technologies": emerging,
            "recommendations": recommendations,
            "demand_outlook": role_data.get("growth_rate", 0.2) > 0.2
        }
    
    def _analyze_skill_struggles(self, signals: Dict, profile: Dict) -> Dict:
        """Analyze if student is struggling with specific skills."""
        stuck_skill = signals.get("stuck_on_skill")
        
        if not stuck_skill:
            return {
                "struggling": False,
                "impact": "none",
                "recommendations": []
            }
        
        skill_data = get_skill_by_id(stuck_skill)
        
        # Analyze impact
        unlocks = skill_data.get("unlocks", [])
        prereqs = skill_data.get("prerequisites", [])
        current_skills = set(profile.get("skills", []))
        
        # Check if prereqs are truly mastered
        missing_prereqs = set(prereqs) - current_skills
        
        recommendations = []
        
        if missing_prereqs:
            recommendations.append(
                f"Review prerequisites first: {', '.join(missing_prereqs)}"
            )
        
        recommendations.append(f"Try different learning resources for {skill_data.get('name', stuck_skill)}")
        recommendations.append("Consider peer study groups or mentorship")
        
        # Calculate blocking impact
        blocking_count = len(unlocks)
        
        return {
            "struggling": True,
            "skill": skill_data.get("name", stuck_skill),
            "skill_id": stuck_skill,
            "impact": "high" if blocking_count > 2 else "medium",
            "blocking_skills": unlocks[:3],
            "missing_prerequisites": list(missing_prereqs),
            "recommendations": recommendations,
            "alternative_paths": self._find_skill_alternatives(stuck_skill)
        }
    
    def _should_reroute(self, progress: Dict, market: Dict, skills: Dict) -> Dict:
        """Determine if re-routing is needed based on all analyses."""
        severity_scores = {
            "none": 0,
            "low": 1,
            "medium": 2,
            "high": 3
        }
        
        total_score = (
            severity_scores.get(progress.get("severity", "none"), 0) +
            severity_scores.get(market.get("impact", "none"), 0) +
            severity_scores.get(skills.get("impact", "none"), 0)
        )
        
        if total_score >= 5:
            return {"needed": True, "urgency": "high"}
        elif total_score >= 3:
            return {"needed": True, "urgency": "medium"}
        elif total_score >= 1:
            return {"needed": False, "urgency": "watch"}
        else:
            return {"needed": False, "urgency": "none"}
    
    def _generate_reroute_options(self, roadmap: Dict, progress: Dict,
                                  signals: Dict, profile: Dict) -> List[Dict]:
        """Generate alternative routing options."""
        options = []
        
        stuck_skill = signals.get("stuck_on_skill")
        current_step = progress.get("current_step", 1)
        
        # Option 1: Bypass the problematic skill
        if stuck_skill:
            options.append({
                "id": "bypass",
                "name": "Bypass Approach",
                "description": f"Skip {stuck_skill} temporarily and learn adjacent skills",
                "pros": ["Maintain momentum", "May return later when ready"],
                "cons": ["Some opportunities may require this skill"],
                "timeline_impact_weeks": -2,
                "recommended_for": "When stuck for more than 2 weeks"
            })
        
        # Option 2: Extended timeline
        options.append({
            "id": "extend",
            "name": "Extended Timeline",
            "description": "Add buffer time to current step for deeper learning",
            "pros": ["Thorough understanding", "Stronger foundation"],
            "cons": ["Delayed career entry", "Motivation risk"],
            "timeline_impact_weeks": 4,
            "recommended_for": "When struggling but making progress"
        })
        
        # Option 3: Alternative skill path
        if stuck_skill:
            alternatives = self._find_skill_alternatives(stuck_skill)
            if alternatives:
                options.append({
                    "id": "alternative_path",
                    "name": "Alternative Skill Path",
                    "description": f"Replace {stuck_skill} with equivalent: {alternatives[0]}",
                    "alternatives": alternatives,
                    "pros": ["Fresh approach", "May suit learning style better"],
                    "cons": ["Some job listings still need original skill"],
                    "timeline_impact_weeks": 2
                })
        
        # Option 4: Intensive bootcamp style
        options.append({
            "id": "intensive",
            "name": "Intensive Mode",
            "description": "Compress remaining timeline with focused effort",
            "pros": ["Faster completion", "High momentum"],
            "cons": ["Risk of burnout", "Less retention"],
            "timeline_impact_weeks": -6,
            "recommended_for": "When highly motivated and time-pressured"
        })
        
        return options
    
    def _find_skill_alternatives(self, skill_id: str) -> List[str]:
        """Find alternative skills that could substitute."""
        skill_data = get_skill_by_id(skill_id)
        category = skill_data.get("category", "")
        
        alternatives = []
        
        for sid, sdata in SKILL_GRAPH.items():
            if sid != skill_id and sdata.get("category") == category:
                # Check if it unlocks similar things
                overlap = set(skill_data.get("unlocks", [])) & set(sdata.get("unlocks", []))
                if overlap:
                    alternatives.append(sid)
        
        return alternatives[:2]
    
    def _recommend_action(self, options: List[Dict]) -> Dict:
        """Recommend the best reroute option."""
        if not options:
            return {"action": "continue", "reason": "No alternatives available"}
        
        # Simple heuristic: prefer options with positive timeline impact
        best = min(options, key=lambda x: abs(x.get("timeline_impact_weeks", 0)))
        
        return {
            "action": best["id"],
            "option": best,
            "reason": f"Minimizes disruption while addressing the issue"
        }
    
    def _explain_progress_status(self, status: str, variance: int) -> str:
        """Generate human-readable progress explanation."""
        explanations = {
            "behind": f"Running {abs(variance)} weeks behind schedule",
            "slightly_behind": f"Slightly behind by {abs(variance)} weeks - recoverable",
            "on_track": "Making expected progress",
            "ahead": f"Ahead of schedule by {abs(variance)} weeks - great work!"
        }
        return explanations.get(status, "Progress being monitored")
    
    def _generate_encouragement(self, progress: Dict) -> str:
        """Generate encouraging message when on track."""
        completed = len(progress.get("completed_steps", []))
        
        messages = [
            "You're making great progress! Keep up the momentum.",
            "Consistency is key - you're doing well!",
            f"Congratulations on completing {completed} steps!",
            "Your dedication is paying off. Stay focused!"
        ]
        
        return messages[completed % len(messages)]
    
    def suggest_micro_actions(self, context: Dict) -> List[Dict]:
        """
        Generate micro-actions for mobile GPS experience.
        Small, actionable steps tied to roadmap progress.
        """
        roadmap = context.get("current_roadmap", {})
        current_step = context.get("progress", {}).get("current_step", 1)
        
        steps = roadmap.get("steps", [])
        if not steps or current_step > len(steps):
            return []
        
        current = steps[current_step - 1]
        actions = current.get("actions", [])
        
        micro_actions = []
        
        for i, action in enumerate(actions[:3]):
            micro_actions.append({
                "id": f"action_{current_step}_{i}",
                "task": action,
                "estimated_minutes": 30 + (i * 15),
                "priority": "high" if i == 0 else "medium",
                "context": f"Part of: {current.get('milestone', 'Current step')}"
            })
        
        # Add daily practice suggestion
        micro_actions.append({
            "id": f"practice_{current_step}",
            "task": "Complete one coding challenge (LeetCode/HackerRank)",
            "estimated_minutes": 20,
            "priority": "medium",
            "context": "Daily practice habit"
        })
        
        return micro_actions
