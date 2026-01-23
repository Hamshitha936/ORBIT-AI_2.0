"""
Mock data for ORBIT AI - Knowledge Graph, Alumni Trajectories, Skills, and Courses.
"""
from typing import Dict, List

# Career Knowledge Graph - Skills and their relationships
SKILL_GRAPH = {
    "python": {
        "name": "Python",
        "category": "programming",
        "difficulty": "beginner",
        "unlocks": ["data-analysis", "machine-learning", "web-backend", "automation"],
        "prerequisites": [],
        "market_demand": 0.95,
        "learning_time_weeks": 6
    },
    "javascript": {
        "name": "JavaScript",
        "category": "programming",
        "difficulty": "beginner",
        "unlocks": ["react", "nodejs", "web-frontend"],
        "prerequisites": [],
        "market_demand": 0.92,
        "learning_time_weeks": 6
    },
    "react": {
        "name": "React",
        "category": "frontend",
        "difficulty": "intermediate",
        "unlocks": ["nextjs", "react-native", "frontend-architecture"],
        "prerequisites": ["javascript", "html-css"],
        "market_demand": 0.90,
        "learning_time_weeks": 8
    },
    "nodejs": {
        "name": "Node.js",
        "category": "backend",
        "difficulty": "intermediate",
        "unlocks": ["express", "api-development", "microservices"],
        "prerequisites": ["javascript"],
        "market_demand": 0.85,
        "learning_time_weeks": 6
    },
    "machine-learning": {
        "name": "Machine Learning",
        "category": "ai-ml",
        "difficulty": "advanced",
        "unlocks": ["deep-learning", "nlp", "computer-vision", "mlops"],
        "prerequisites": ["python", "statistics", "linear-algebra"],
        "market_demand": 0.95,
        "learning_time_weeks": 12
    },
    "deep-learning": {
        "name": "Deep Learning",
        "category": "ai-ml",
        "difficulty": "advanced",
        "unlocks": ["transformers", "generative-ai", "reinforcement-learning"],
        "prerequisites": ["machine-learning", "neural-networks"],
        "market_demand": 0.92,
        "learning_time_weeks": 10
    },
    "sql": {
        "name": "SQL",
        "category": "data",
        "difficulty": "beginner",
        "unlocks": ["database-design", "data-engineering", "analytics"],
        "prerequisites": [],
        "market_demand": 0.88,
        "learning_time_weeks": 4
    },
    "docker": {
        "name": "Docker",
        "category": "devops",
        "difficulty": "intermediate",
        "unlocks": ["kubernetes", "containerization", "ci-cd"],
        "prerequisites": ["linux-basics"],
        "market_demand": 0.87,
        "learning_time_weeks": 4
    },
    "kubernetes": {
        "name": "Kubernetes",
        "category": "devops",
        "difficulty": "advanced",
        "unlocks": ["cloud-architecture", "platform-engineering"],
        "prerequisites": ["docker", "linux-basics"],
        "market_demand": 0.85,
        "learning_time_weeks": 8
    },
    "aws": {
        "name": "AWS",
        "category": "cloud",
        "difficulty": "intermediate",
        "unlocks": ["cloud-architecture", "serverless", "devops"],
        "prerequisites": [],
        "market_demand": 0.90,
        "learning_time_weeks": 8
    },
    "statistics": {
        "name": "Statistics",
        "category": "math",
        "difficulty": "intermediate",
        "unlocks": ["machine-learning", "data-science", "ab-testing"],
        "prerequisites": [],
        "market_demand": 0.75,
        "learning_time_weeks": 6
    },
    "html-css": {
        "name": "HTML/CSS",
        "category": "frontend",
        "difficulty": "beginner",
        "unlocks": ["javascript", "web-design", "accessibility"],
        "prerequisites": [],
        "market_demand": 0.70,
        "learning_time_weeks": 3
    },
    "git": {
        "name": "Git",
        "category": "tools",
        "difficulty": "beginner",
        "unlocks": ["collaboration", "ci-cd", "open-source"],
        "prerequisites": [],
        "market_demand": 0.95,
        "learning_time_weeks": 2
    },
    "system-design": {
        "name": "System Design",
        "category": "architecture",
        "difficulty": "advanced",
        "unlocks": ["senior-roles", "tech-lead", "architect"],
        "prerequisites": ["api-development", "database-design", "distributed-systems"],
        "market_demand": 0.88,
        "learning_time_weeks": 10
    },
    "cybersecurity": {
        "name": "Cybersecurity",
        "category": "security",
        "difficulty": "intermediate",
        "unlocks": ["penetration-testing", "security-engineering", "devsecops"],
        "prerequisites": ["linux-basics", "networking"],
        "market_demand": 0.92,
        "learning_time_weeks": 10
    }
}

# Career Roles with requirements
CAREER_ROLES = {
    "fullstack": {
        "title": "Full Stack Developer",
        "required_skills": ["javascript", "react", "nodejs", "sql", "git"],
        "nice_to_have": ["docker", "aws", "typescript"],
        "market_demand": "very_high",
        "growth_rate": 0.25,
        "saturation_index": 0.35,  # 0 = saturated, 1 = undersupplied
        "salary_range": [95000, 150000],
        "fragility_score": 0.3  # How vulnerable to market shifts
    },
    "ml-engineer": {
        "title": "ML Engineer",
        "required_skills": ["python", "machine-learning", "deep-learning", "sql"],
        "nice_to_have": ["kubernetes", "mlops", "spark"],
        "market_demand": "very_high",
        "growth_rate": 0.40,
        "saturation_index": 0.65,
        "salary_range": [120000, 180000],
        "fragility_score": 0.25
    },
    "data-scientist": {
        "title": "Data Scientist",
        "required_skills": ["python", "statistics", "machine-learning", "sql"],
        "nice_to_have": ["deep-learning", "visualization", "big-data"],
        "market_demand": "very_high",
        "growth_rate": 0.35,
        "saturation_index": 0.45,
        "salary_range": [100000, 160000],
        "fragility_score": 0.35
    },
    "devops": {
        "title": "DevOps Engineer",
        "required_skills": ["docker", "kubernetes", "aws", "git", "linux-basics"],
        "nice_to_have": ["terraform", "monitoring", "security"],
        "market_demand": "very_high",
        "growth_rate": 0.30,
        "saturation_index": 0.55,
        "salary_range": [100000, 160000],
        "fragility_score": 0.2
    },
    "frontend": {
        "title": "Frontend Developer",
        "required_skills": ["javascript", "react", "html-css", "git"],
        "nice_to_have": ["typescript", "nextjs", "testing"],
        "market_demand": "high",
        "growth_rate": 0.22,
        "saturation_index": 0.40,
        "salary_range": [80000, 130000],
        "fragility_score": 0.4
    },
    "backend": {
        "title": "Backend Developer",
        "required_skills": ["python", "sql", "api-development", "git"],
        "nice_to_have": ["docker", "aws", "microservices"],
        "market_demand": "high",
        "growth_rate": 0.20,
        "saturation_index": 0.45,
        "salary_range": [90000, 145000],
        "fragility_score": 0.3
    },
    "cybersecurity": {
        "title": "Security Engineer",
        "required_skills": ["cybersecurity", "linux-basics", "networking", "python"],
        "nice_to_have": ["cloud-security", "penetration-testing", "compliance"],
        "market_demand": "very_high",
        "growth_rate": 0.33,
        "saturation_index": 0.70,
        "salary_range": [100000, 165000],
        "fragility_score": 0.15
    },
    "ai-researcher": {
        "title": "AI Researcher",
        "required_skills": ["python", "deep-learning", "statistics", "machine-learning"],
        "nice_to_have": ["research-papers", "transformers", "reinforcement-learning"],
        "market_demand": "high",
        "growth_rate": 0.32,
        "saturation_index": 0.75,
        "salary_range": [130000, 200000],
        "fragility_score": 0.2
    }
}

# Anonymized Alumni Trajectories (Ghost Paths)
ALUMNI_TRAJECTORIES = [
    {
        "id": "alum_001",
        "starting_profile": {
            "cgpa": "8.5",
            "initial_skills": ["python", "sql"],
            "graduation_year": 2020
        },
        "path": [
            {"year": 1, "role": "Junior Data Analyst", "skills_gained": ["visualization", "statistics"]},
            {"year": 2, "role": "Data Analyst", "skills_gained": ["machine-learning"]},
            {"year": 3, "role": "Data Scientist", "skills_gained": ["deep-learning"]},
            {"year": 4, "role": "Senior Data Scientist", "skills_gained": ["mlops"]}
        ],
        "pivots": [],
        "final_role": "data-scientist"
    },
    {
        "id": "alum_002",
        "starting_profile": {
            "cgpa": "7.8",
            "initial_skills": ["javascript", "html-css"],
            "graduation_year": 2019
        },
        "path": [
            {"year": 1, "role": "Junior Frontend Developer", "skills_gained": ["react"]},
            {"year": 2, "role": "Frontend Developer", "skills_gained": ["nodejs"]},
            {"year": 3, "role": "Full Stack Developer", "skills_gained": ["aws", "docker"]},
            {"year": 5, "role": "Senior Full Stack Developer", "skills_gained": ["system-design"]}
        ],
        "pivots": [{"year": 2, "from": "frontend", "to": "fullstack", "reason": "career growth"}],
        "final_role": "fullstack"
    },
    {
        "id": "alum_003",
        "starting_profile": {
            "cgpa": "9.0",
            "initial_skills": ["python", "statistics"],
            "graduation_year": 2018
        },
        "path": [
            {"year": 1, "role": "ML Intern", "skills_gained": ["machine-learning"]},
            {"year": 2, "role": "ML Engineer", "skills_gained": ["deep-learning", "docker"]},
            {"year": 3, "role": "Senior ML Engineer", "skills_gained": ["kubernetes", "mlops"]},
            {"year": 5, "role": "ML Tech Lead", "skills_gained": ["system-design"]}
        ],
        "pivots": [],
        "final_role": "ml-engineer"
    },
    {
        "id": "alum_004",
        "starting_profile": {
            "cgpa": "7.2",
            "initial_skills": ["python"],
            "graduation_year": 2020
        },
        "path": [
            {"year": 1, "role": "QA Engineer", "skills_gained": ["testing", "automation"]},
            {"year": 2, "role": "DevOps Engineer", "skills_gained": ["docker", "kubernetes"]},
            {"year": 3, "role": "Senior DevOps", "skills_gained": ["aws", "terraform"]},
            {"year": 4, "role": "Platform Engineer", "skills_gained": ["system-design"]}
        ],
        "pivots": [{"year": 1, "from": "qa", "to": "devops", "reason": "interest in infrastructure"}],
        "final_role": "devops"
    },
    {
        "id": "alum_005",
        "starting_profile": {
            "cgpa": "8.0",
            "initial_skills": ["html-css", "javascript"],
            "graduation_year": 2021
        },
        "path": [
            {"year": 1, "role": "Frontend Developer", "skills_gained": ["react", "typescript"]},
            {"year": 2, "role": "Senior Frontend Developer", "skills_gained": ["nextjs", "testing"]},
            {"year": 3, "role": "Frontend Architect", "skills_gained": ["system-design", "performance"]}
        ],
        "pivots": [],
        "final_role": "frontend"
    },
    {
        "id": "alum_006",
        "starting_profile": {
            "cgpa": "8.7",
            "initial_skills": ["python", "linux-basics"],
            "graduation_year": 2019
        },
        "path": [
            {"year": 1, "role": "SOC Analyst", "skills_gained": ["cybersecurity", "networking"]},
            {"year": 2, "role": "Security Engineer", "skills_gained": ["penetration-testing"]},
            {"year": 3, "role": "Senior Security Engineer", "skills_gained": ["cloud-security"]},
            {"year": 5, "role": "Security Architect", "skills_gained": ["system-design"]}
        ],
        "pivots": [],
        "final_role": "cybersecurity"
    }
]

# Learning Resources / Courses
COURSES = {
    "python-basics": {
        "name": "Python for Everybody",
        "provider": "Coursera",
        "skills_taught": ["python"],
        "duration_weeks": 6,
        "difficulty": "beginner",
        "rating": 4.8
    },
    "ml-course": {
        "name": "Machine Learning Specialization",
        "provider": "Coursera",
        "skills_taught": ["machine-learning", "deep-learning"],
        "duration_weeks": 12,
        "difficulty": "intermediate",
        "rating": 4.9
    },
    "react-bootcamp": {
        "name": "React - The Complete Guide",
        "provider": "Udemy",
        "skills_taught": ["react", "javascript"],
        "duration_weeks": 8,
        "difficulty": "intermediate",
        "rating": 4.7
    },
    "aws-cert": {
        "name": "AWS Solutions Architect",
        "provider": "AWS",
        "skills_taught": ["aws", "cloud-architecture"],
        "duration_weeks": 10,
        "difficulty": "intermediate",
        "rating": 4.6
    },
    "docker-k8s": {
        "name": "Docker and Kubernetes Complete Guide",
        "provider": "Udemy",
        "skills_taught": ["docker", "kubernetes"],
        "duration_weeks": 6,
        "difficulty": "intermediate",
        "rating": 4.7
    },
    "security-plus": {
        "name": "CompTIA Security+",
        "provider": "CompTIA",
        "skills_taught": ["cybersecurity", "networking"],
        "duration_weeks": 8,
        "difficulty": "intermediate",
        "rating": 4.5
    }
}

# Market Trends with historical data
MARKET_TRENDS = {
    "ai-ml": {
        "current_demand": 0.95,
        "trend": "rising",
        "yoy_growth": 0.40,
        "volatility": 0.15,
        "emerging_technologies": ["llm", "generative-ai", "mlops"]
    },
    "cloud": {
        "current_demand": 0.90,
        "trend": "stable",
        "yoy_growth": 0.25,
        "volatility": 0.08,
        "emerging_technologies": ["serverless", "edge-computing", "multi-cloud"]
    },
    "security": {
        "current_demand": 0.92,
        "trend": "rising",
        "yoy_growth": 0.33,
        "volatility": 0.05,
        "emerging_technologies": ["zero-trust", "ai-security", "devsecops"]
    },
    "frontend": {
        "current_demand": 0.85,
        "trend": "stable",
        "yoy_growth": 0.18,
        "volatility": 0.12,
        "emerging_technologies": ["server-components", "web-assembly", "edge-rendering"]
    },
    "backend": {
        "current_demand": 0.88,
        "trend": "stable",
        "yoy_growth": 0.20,
        "volatility": 0.10,
        "emerging_technologies": ["rust", "event-driven", "graphql"]
    }
}


def get_skill_by_id(skill_id: str) -> Dict:
    """Get skill details by ID."""
    return SKILL_GRAPH.get(skill_id, {})


def get_role_by_id(role_id: str) -> Dict:
    """Get role details by ID."""
    return CAREER_ROLES.get(role_id, {})


def get_alumni_by_profile(skills: List[str], target_role: str) -> List[Dict]:
    """Find alumni with similar profiles."""
    matching = []
    for alum in ALUMNI_TRAJECTORIES:
        if alum["final_role"] == target_role:
            matching.append(alum)
        elif any(s in alum["starting_profile"]["initial_skills"] for s in skills):
            matching.append(alum)
    return matching[:3]  # Return top 3 matches


def get_skills_for_role(role_id: str) -> List[str]:
    """Get all skills needed for a role."""
    role = CAREER_ROLES.get(role_id, {})
    return role.get("required_skills", []) + role.get("nice_to_have", [])


def calculate_skill_gap(current_skills: List[str], target_role: str) -> Dict:
    """Calculate skill gap for a target role."""
    role = CAREER_ROLES.get(target_role, {})
    required = set(role.get("required_skills", []))
    current = set(current_skills)
    
    missing = required - current
    total_weeks = sum(
        SKILL_GRAPH.get(s, {}).get("learning_time_weeks", 4) 
        for s in missing
    )
    
    return {
        "missing_skills": list(missing),
        "total_learning_weeks": total_weeks,
        "readiness_score": len(current & required) / max(len(required), 1)
    }
