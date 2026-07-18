import os
import json
from typing import Dict, List, Optional
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

# Try to import Google's Generative AI, fall back to mock if not available
try:
    import google.generativeai as genai
    GEMINI_AVAILABLE = True
except ImportError:
    GEMINI_AVAILABLE = False


class CareerEngine:
    """AI-powered career path generation engine."""
    
    def __init__(self):
        self.gemini_model = None
        if GEMINI_AVAILABLE:
            api_key = os.getenv("GEMINI_API_KEY") or os.getenv("GOOGLE_API_KEY")
            if api_key:
                genai.configure(api_key=api_key)
                self.gemini_model = genai.GenerativeModel("gemini-1.5-flash")
    
    def generate_roadmap(self, profile: Dict, destination: Dict, market_trends: Dict) -> Dict:
        """Generate a 5-step career roadmap."""
        
        if self.gemini_model:
            return self._generate_with_ai(profile, destination, market_trends)
        else:
            return self._generate_fallback(profile, destination, market_trends)
    
    def _generate_with_ai(self, profile: Dict, destination: Dict, market_trends: Dict) -> Dict:
        """Generate roadmap using Gemini AI."""
        prompt = f"""
        You are a Career Navigation Engine for engineering students. Generate a 5-step career roadmap.
        
        Student Profile:
        - Name: {profile.get('name', 'Student')}
        - Current Skills: {', '.join(profile.get('skills', []))}
        - CGPA: {profile.get('cgpa', 'N/A')}
        - Interests: {', '.join(profile.get('interests', []))}
        - Years to Graduation: {profile.get('yearsToGraduation', '2')}
        
        Target Role: {destination.get('title', 'Software Developer')}
        Job Market Demand: {destination.get('demand', 'High')}
        
        Market Trends for this role:
        - Top Skills: {', '.join(market_trends.get('top_skills', []))}
        - Emerging Skills: {', '.join(market_trends.get('emerging_skills', []))}
        
        Generate a personalized 5-step roadmap. Each step should have:
        1. A clear milestone name
        2. 2-3 specific action items
        3. Estimated duration in weeks
        
        Respond ONLY in this exact JSON format:
        {{
            "status": "success",
            "route_summary": "Brief description of the career path",
            "navigation_steps": [
                {{
                    "step_number": 1,
                    "milestone": "Milestone Name",
                    "actions": ["Task 1", "Task 2", "Task 3"],
                    "duration": "X weeks",
                    "status": "current"
                }}
            ]
        }}
        
        First step should have status "current", rest should be "upcoming".
        """
        
        try:
            response = self.gemini_model.generate_content(prompt)
            response_text = response.text
            
            # Extract JSON from response
            json_start = response_text.find('{')
            json_end = response_text.rfind('}') + 1
            if json_start != -1 and json_end > json_start:
                json_str = response_text[json_start:json_end]
                return json.loads(json_str)
        except Exception as e:
            print(f"AI generation failed: {e}")
        
        # Fallback if AI fails
        return self._generate_fallback(profile, destination, market_trends)
    
    def _generate_fallback(self, profile: Dict, destination: Dict, market_trends: Dict) -> Dict:
        """Generate roadmap without AI (fallback)."""
        
        role_id = destination.get('id', 'default')
        role_title = destination.get('title', 'Software Developer')
        current_skills = profile.get('skills', [])
        
        # Role-specific roadmaps
        roadmaps = {
            'fullstack': [
                {
                    'milestone': 'Master Frontend Fundamentals',
                    'actions': ['Complete React course on freeCodeCamp', 'Build 3 frontend projects', 'Learn state management with Redux'],
                    'duration': '6 weeks'
                },
                {
                    'milestone': 'Backend Development Mastery',
                    'actions': ['Learn Node.js and Express.js', 'Build REST APIs', 'Implement authentication & authorization'],
                    'duration': '5 weeks'
                },
                {
                    'milestone': 'Database Proficiency',
                    'actions': ['Master SQL with PostgreSQL', 'Learn MongoDB basics', 'Practice database design patterns'],
                    'duration': '4 weeks'
                },
                {
                    'milestone': 'Full Stack Projects',
                    'actions': ['Build end-to-end application', 'Deploy to AWS/Vercel/Heroku', 'Implement CI/CD pipeline'],
                    'duration': '6 weeks'
                },
                {
                    'milestone': 'Job Preparation & Launch',
                    'actions': ['Create portfolio website', 'Practice coding interviews on LeetCode', 'Apply to 10+ positions weekly'],
                    'duration': '4 weeks'
                }
            ],
            'frontend': [
                {
                    'milestone': 'HTML/CSS Mastery',
                    'actions': ['Complete HTML/CSS certification', 'Build 5 responsive layouts', 'Learn CSS animations'],
                    'duration': '4 weeks'
                },
                {
                    'milestone': 'JavaScript Proficiency',
                    'actions': ['Complete JavaScript course', 'Master ES6+ features', 'Build interactive web apps'],
                    'duration': '5 weeks'
                },
                {
                    'milestone': 'React Framework',
                    'actions': ['Complete React bootcamp', 'Learn hooks and context', 'Build 3 React projects'],
                    'duration': '6 weeks'
                },
                {
                    'milestone': 'Advanced Frontend',
                    'actions': ['Learn TypeScript', 'Master testing (Jest, RTL)', 'Explore Next.js'],
                    'duration': '5 weeks'
                },
                {
                    'milestone': 'Portfolio & Job Hunt',
                    'actions': ['Build stunning portfolio', 'Contribute to open source', 'Prepare for interviews'],
                    'duration': '4 weeks'
                }
            ],
            'backend': [
                {
                    'milestone': 'Programming Foundation',
                    'actions': ['Master Python or Node.js', 'Learn data structures & algorithms', 'Understand OOP principles'],
                    'duration': '5 weeks'
                },
                {
                    'milestone': 'API Development',
                    'actions': ['Learn REST API design', 'Build APIs with Express/FastAPI', 'Implement authentication'],
                    'duration': '5 weeks'
                },
                {
                    'milestone': 'Database Systems',
                    'actions': ['Master SQL databases', 'Learn NoSQL (MongoDB, Redis)', 'Database optimization'],
                    'duration': '4 weeks'
                },
                {
                    'milestone': 'Cloud & DevOps Basics',
                    'actions': ['Learn Docker containerization', 'Deploy to cloud (AWS/GCP)', 'Basic CI/CD setup'],
                    'duration': '5 weeks'
                },
                {
                    'milestone': 'Career Launch',
                    'actions': ['Build impressive projects', 'System design interview prep', 'Apply strategically'],
                    'duration': '4 weeks'
                }
            ],
            'data-scientist': [
                {
                    'milestone': 'Python & Statistics',
                    'actions': ['Master Python for Data Science', 'Complete statistics course', 'Learn NumPy and Pandas'],
                    'duration': '6 weeks'
                },
                {
                    'milestone': 'Data Visualization',
                    'actions': ['Learn Matplotlib and Seaborn', 'Master Tableau/PowerBI', 'Create 5 visualization projects'],
                    'duration': '4 weeks'
                },
                {
                    'milestone': 'Machine Learning',
                    'actions': ['Complete Andrew Ng ML course', 'Implement core algorithms', 'Kaggle competitions'],
                    'duration': '8 weeks'
                },
                {
                    'milestone': 'Deep Learning',
                    'actions': ['Learn TensorFlow or PyTorch', 'Build neural networks', 'Specialize in NLP/CV'],
                    'duration': '6 weeks'
                },
                {
                    'milestone': 'Industry Preparation',
                    'actions': ['Build impressive portfolio', 'Publish on GitHub', 'Network and apply'],
                    'duration': '4 weeks'
                }
            ],
            'ml-engineer': [
                {
                    'milestone': 'Programming & Math',
                    'actions': ['Master Python programming', 'Linear algebra & calculus', 'Probability & statistics'],
                    'duration': '6 weeks'
                },
                {
                    'milestone': 'Machine Learning Core',
                    'actions': ['ML algorithms from scratch', 'Scikit-learn mastery', 'Model evaluation techniques'],
                    'duration': '6 weeks'
                },
                {
                    'milestone': 'Deep Learning',
                    'actions': ['Complete deep learning courses', 'PyTorch or TensorFlow', 'Build neural network projects'],
                    'duration': '6 weeks'
                },
                {
                    'milestone': 'MLOps & Production',
                    'actions': ['Learn MLflow/Kubeflow', 'Model deployment techniques', 'CI/CD for ML'],
                    'duration': '5 weeks'
                },
                {
                    'milestone': 'Specialization & Career',
                    'actions': ['Choose focus area (NLP/CV/RL)', 'Publish research/projects', 'Industry applications'],
                    'duration': '5 weeks'
                }
            ],
            'devops': [
                {
                    'milestone': 'Linux & Scripting',
                    'actions': ['Master Linux administration', 'Learn Bash scripting', 'Python automation'],
                    'duration': '4 weeks'
                },
                {
                    'milestone': 'Containerization',
                    'actions': ['Master Docker', 'Learn Kubernetes basics', 'Container orchestration'],
                    'duration': '5 weeks'
                },
                {
                    'milestone': 'Cloud Platforms',
                    'actions': ['AWS or GCP certification', 'Infrastructure as Code (Terraform)', 'Cloud architecture'],
                    'duration': '6 weeks'
                },
                {
                    'milestone': 'CI/CD & Automation',
                    'actions': ['Jenkins/GitHub Actions', 'Ansible configuration', 'Pipeline optimization'],
                    'duration': '5 weeks'
                },
                {
                    'milestone': 'Monitoring & Career',
                    'actions': ['Learn Prometheus/Grafana', 'Incident management', 'Build DevOps portfolio'],
                    'duration': '4 weeks'
                }
            ],
            'cybersecurity': [
                {
                    'milestone': 'Security Fundamentals',
                    'actions': ['CompTIA Security+ preparation', 'Networking basics', 'Security concepts'],
                    'duration': '5 weeks'
                },
                {
                    'milestone': 'Ethical Hacking',
                    'actions': ['Learn penetration testing', 'Practice on HackTheBox', 'OWASP Top 10'],
                    'duration': '6 weeks'
                },
                {
                    'milestone': 'Defense & Monitoring',
                    'actions': ['SIEM tools (Splunk)', 'Incident response', 'Security automation'],
                    'duration': '5 weeks'
                },
                {
                    'milestone': 'Advanced Security',
                    'actions': ['Cloud security', 'Application security', 'Forensics basics'],
                    'duration': '5 weeks'
                },
                {
                    'milestone': 'Certification & Career',
                    'actions': ['Pursue CEH or OSCP', 'Build security portfolio', 'CTF competitions'],
                    'duration': '4 weeks'
                }
            ]
        }
        
        # Default roadmap
        default_roadmap = [
            {
                'milestone': 'Foundation Skills',
                'actions': ['Master core programming language', 'Learn version control (Git)', 'Development best practices'],
                'duration': '4 weeks'
            },
            {
                'milestone': 'Specialized Knowledge',
                'actions': ['Complete relevant online courses', 'Get certified if applicable', 'Build foundational projects'],
                'duration': '6 weeks'
            },
            {
                'milestone': 'Hands-on Projects',
                'actions': ['Build 3-4 portfolio projects', 'Contribute to open source', 'Document your work'],
                'duration': '6 weeks'
            },
            {
                'milestone': 'Advanced Concepts',
                'actions': ['System design basics', 'Architecture patterns', 'Emerging technologies'],
                'duration': '4 weeks'
            },
            {
                'milestone': 'Career Launch',
                'actions': ['Optimize LinkedIn profile', 'Practice interviews', 'Apply strategically'],
                'duration': '4 weeks'
            }
        ]
        
        steps = roadmaps.get(role_id, default_roadmap)
        
        return {
            'status': 'success',
            'route_summary': f"Personalized roadmap to become a {role_title} based on your current skills: {', '.join(current_skills[:3]) if current_skills else 'building from scratch'}",
            'navigation_steps': [
                {
                    'step_number': i + 1,
                    'milestone': step['milestone'],
                    'actions': step['actions'],
                    'duration': step['duration'],
                    'status': 'current' if i == 0 else 'upcoming'
                }
                for i, step in enumerate(steps)
            ],
            'alternative_detour': None
        }
    
    def generate_detour(self, profile: Dict, destination: Dict, failed_milestone: Dict) -> Dict:
        """Generate an alternative path when a milestone fails."""
        
        milestone_name = failed_milestone.get('milestone', 'Current Step')
        
        if self.gemini_model:
            prompt = f"""
            A student has failed a milestone in their career roadmap. Generate an alternative detour.
            
            Failed Milestone: {milestone_name}
            Target Role: {destination.get('title', 'Developer')}
            Current Skills: {', '.join(profile.get('skills', []))}
            
            Generate an alternative path that:
            1. Bypasses the failed milestone
            2. Still moves toward the career goal
            3. Uses alternative skills or approaches
            
            Respond in this JSON format:
            {{
                "description": "Brief explanation of the alternative path",
                "alternative_skills": ["Skill 1", "Skill 2", "Skill 3"],
                "bypass_project": "A project that demonstrates equivalent competency"
            }}
            """
            
            try:
                response = self.gemini_model.generate_content(prompt)
                response_text = response.text
                json_start = response_text.find('{')
                json_end = response_text.rfind('}') + 1
                if json_start != -1 and json_end > json_start:
                    return json.loads(response_text[json_start:json_end])
            except Exception as e:
                print(f"AI detour generation failed: {e}")
        
        # Fallback detour
        return {
            'description': f"Don't worry about {milestone_name}! Here's an alternative path that demonstrates equivalent skills through practical experience.",
            'alternative_skills': [
                'Self-paced online courses',
                'Open source contributions',
                'Personal project portfolio'
            ],
            'bypass_project': f"Build a comprehensive project that showcases the skills from '{milestone_name}' without requiring formal certification. Focus on practical demonstration over credentials."
        }
