from typing import Dict, List, Optional


class MarketData:
    """Market intelligence and skill demand data for career roles."""
    
    def __init__(self):
        self.role_trends = {
            'fullstack': {
                'role': 'Full Stack Developer',
                'demand': 'Very High',
                'growth': '+25%',
                'top_skills': [
                    'JavaScript/TypeScript', 'React', 'Node.js', 
                    'Python', 'SQL', 'AWS/Cloud'
                ],
                'emerging_skills': [
                    'AI/ML integration', 'GraphQL', 'Serverless',
                    'WebSockets', 'Microservices'
                ],
                'avg_salary': '$95,000 - $150,000',
                'job_openings': '250,000+'
            },
            'frontend': {
                'role': 'Frontend Developer',
                'demand': 'High',
                'growth': '+22%',
                'top_skills': [
                    'JavaScript', 'React', 'HTML/CSS',
                    'TypeScript', 'Responsive Design', 'Git'
                ],
                'emerging_skills': [
                    'Next.js', 'Tailwind CSS', 'Web Components',
                    'Performance Optimization', 'Accessibility'
                ],
                'avg_salary': '$80,000 - $130,000',
                'job_openings': '180,000+'
            },
            'backend': {
                'role': 'Backend Developer',
                'demand': 'High',
                'growth': '+20%',
                'top_skills': [
                    'Python', 'Node.js', 'Java',
                    'SQL', 'REST APIs', 'Docker'
                ],
                'emerging_skills': [
                    'Kubernetes', 'GraphQL', 'gRPC',
                    'Event-driven architecture', 'Serverless'
                ],
                'avg_salary': '$90,000 - $145,000',
                'job_openings': '200,000+'
            },
            'mobile': {
                'role': 'Mobile Developer',
                'demand': 'High',
                'growth': '+18%',
                'top_skills': [
                    'React Native', 'Flutter', 'Swift',
                    'Kotlin', 'REST APIs', 'Firebase'
                ],
                'emerging_skills': [
                    'Cross-platform development', 'AR/VR mobile',
                    'Mobile ML', 'Offline-first apps'
                ],
                'avg_salary': '$85,000 - $140,000',
                'job_openings': '120,000+'
            },
            'data-scientist': {
                'role': 'Data Scientist',
                'demand': 'Very High',
                'growth': '+35%',
                'top_skills': [
                    'Python', 'SQL', 'Machine Learning',
                    'Statistics', 'Data Visualization', 'Pandas'
                ],
                'emerging_skills': [
                    'Deep Learning', 'NLP', 'MLOps',
                    'Large Language Models', 'AutoML'
                ],
                'avg_salary': '$100,000 - $160,000',
                'job_openings': '150,000+'
            },
            'ml-engineer': {
                'role': 'ML Engineer',
                'demand': 'Very High',
                'growth': '+40%',
                'top_skills': [
                    'Python', 'TensorFlow/PyTorch', 'ML Algorithms',
                    'Deep Learning', 'MLOps', 'Cloud ML'
                ],
                'emerging_skills': [
                    'LLM Fine-tuning', 'Model Optimization',
                    'Edge ML', 'Responsible AI', 'Vector Databases'
                ],
                'avg_salary': '$120,000 - $180,000',
                'job_openings': '100,000+'
            },
            'data-engineer': {
                'role': 'Data Engineer',
                'demand': 'High',
                'growth': '+28%',
                'top_skills': [
                    'Python', 'SQL', 'Spark',
                    'Airflow', 'ETL', 'Cloud Data'
                ],
                'emerging_skills': [
                    'Real-time streaming', 'Data Mesh',
                    'dbt', 'Snowflake', 'Databricks'
                ],
                'avg_salary': '$95,000 - $155,000',
                'job_openings': '130,000+'
            },
            'ai-researcher': {
                'role': 'AI Researcher',
                'demand': 'High',
                'growth': '+32%',
                'top_skills': [
                    'Python', 'Deep Learning', 'Mathematics',
                    'Research Methods', 'PyTorch', 'Publications'
                ],
                'emerging_skills': [
                    'Transformer architectures', 'Reinforcement Learning',
                    'Multimodal AI', 'AI Safety', 'Generative AI'
                ],
                'avg_salary': '$130,000 - $200,000',
                'job_openings': '30,000+'
            },
            'devops': {
                'role': 'DevOps Engineer',
                'demand': 'Very High',
                'growth': '+30%',
                'top_skills': [
                    'Linux', 'Docker', 'Kubernetes',
                    'CI/CD', 'AWS/GCP/Azure', 'Terraform'
                ],
                'emerging_skills': [
                    'GitOps', 'Platform Engineering',
                    'DevSecOps', 'FinOps', 'Observability'
                ],
                'avg_salary': '$100,000 - $160,000',
                'job_openings': '140,000+'
            },
            'cloud-architect': {
                'role': 'Cloud Architect',
                'demand': 'High',
                'growth': '+26%',
                'top_skills': [
                    'AWS/GCP/Azure', 'Architecture Design', 'Networking',
                    'Security', 'IaC', 'Microservices'
                ],
                'emerging_skills': [
                    'Multi-cloud', 'Serverless Architecture',
                    'Cost Optimization', 'Zero Trust', 'Edge Computing'
                ],
                'avg_salary': '$130,000 - $190,000',
                'job_openings': '80,000+'
            },
            'sre': {
                'role': 'Site Reliability Engineer',
                'demand': 'High',
                'growth': '+24%',
                'top_skills': [
                    'Linux', 'Python/Go', 'Kubernetes',
                    'Monitoring', 'Incident Response', 'Automation'
                ],
                'emerging_skills': [
                    'AIOps', 'Chaos Engineering',
                    'SLO/SLI Management', 'Platform Engineering'
                ],
                'avg_salary': '$110,000 - $170,000',
                'job_openings': '60,000+'
            },
            'platform-engineer': {
                'role': 'Platform Engineer',
                'demand': 'High',
                'growth': '+28%',
                'top_skills': [
                    'Kubernetes', 'Terraform', 'CI/CD',
                    'Cloud Platforms', 'Developer Experience', 'APIs'
                ],
                'emerging_skills': [
                    'Internal Developer Platforms', 'GitOps',
                    'Service Mesh', 'self-service infrastructure'
                ],
                'avg_salary': '$115,000 - $175,000',
                'job_openings': '50,000+'
            },
            'cybersecurity': {
                'role': 'Security Engineer',
                'demand': 'Very High',
                'growth': '+33%',
                'top_skills': [
                    'Network Security', 'SIEM', 'Penetration Testing',
                    'Cryptography', 'Incident Response', 'Cloud Security'
                ],
                'emerging_skills': [
                    'AI Security', 'Zero Trust Architecture',
                    'DevSecOps', 'Threat Intelligence', 'SOC Automation'
                ],
                'avg_salary': '$100,000 - $165,000',
                'job_openings': '120,000+'
            },
            'blockchain': {
                'role': 'Blockchain Developer',
                'demand': 'Medium',
                'growth': '+15%',
                'top_skills': [
                    'Solidity', 'Web3.js', 'Smart Contracts',
                    'Ethereum', 'Cryptography', 'JavaScript'
                ],
                'emerging_skills': [
                    'Layer 2 Solutions', 'Cross-chain',
                    'DeFi protocols', 'NFT development', 'Rust'
                ],
                'avg_salary': '$90,000 - $150,000',
                'job_openings': '25,000+'
            },
            'game-dev': {
                'role': 'Game Developer',
                'demand': 'Medium',
                'growth': '+12%',
                'top_skills': [
                    'C++', 'Unity', 'Unreal Engine',
                    '3D Mathematics', 'Game Design', 'Graphics'
                ],
                'emerging_skills': [
                    'VR/AR Development', 'Procedural Generation',
                    'Live Service Games', 'Cross-platform'
                ],
                'avg_salary': '$70,000 - $130,000',
                'job_openings': '40,000+'
            },
            'embedded': {
                'role': 'Embedded Systems Engineer',
                'demand': 'Medium',
                'growth': '+10%',
                'top_skills': [
                    'C/C++', 'Microcontrollers', 'RTOS',
                    'Hardware Interfaces', 'Debugging', 'Linux'
                ],
                'emerging_skills': [
                    'IoT Protocols', 'Edge AI',
                    'Rust', 'Security', 'Low-power Design'
                ],
                'avg_salary': '$85,000 - $140,000',
                'job_openings': '35,000+'
            }
        }
    
    def get_trends_for_role(self, role_id: str) -> Optional[Dict]:
        """Get market trends for a specific role."""
        return self.role_trends.get(role_id)
    
    def get_all_roles(self) -> List[Dict]:
        """Get list of all available roles with their trends."""
        return [
            {'id': role_id, **data}
            for role_id, data in self.role_trends.items()
        ]
    
    def get_top_demanded_skills(self, role_id: str) -> List[str]:
        """Get top demanded skills for a role."""
        role_data = self.role_trends.get(role_id, {})
        return role_data.get('top_skills', [])
    
    def get_emerging_skills(self, role_id: str) -> List[str]:
        """Get emerging skills for a role."""
        role_data = self.role_trends.get(role_id, {})
        return role_data.get('emerging_skills', [])
