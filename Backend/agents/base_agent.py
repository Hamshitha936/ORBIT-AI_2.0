"""
Base Agent class for ORBIT AI multi-agent system.
All specialized agents inherit from this base class.
"""
import os
import json
import requests
from typing import Dict, List, Optional, Any
from abc import ABC, abstractmethod
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions"
GROQ_MODEL = "llama-3.3-70b-versatile"


class BaseAgent(ABC):
    """Abstract base class for all ORBIT AI agents."""
    
    def __init__(self, name: str, description: str):
        self.name = name
        self.description = description
        self.api_key = os.getenv("GROQ_API_KEY", "")
        self.gemini_model = None
    
    def _call_llm(self, prompt: str) -> Optional[str]:
        """Call the Groq LLM with a prompt and return the response."""
        if not self.api_key:
            return None
        
        try:
            response = requests.post(
                GROQ_API_URL,
                headers={
                    "Content-Type": "application/json",
                    "Authorization": f"Bearer {self.api_key}"
                },
                json={
                    "model": GROQ_MODEL,
                    "messages": [
                        {"role": "user", "content": prompt}
                    ],
                    "temperature": 0.7,
                    "max_tokens": 2000
                },
                timeout=30
            )
            data = response.json()
            if "error" in data:
                print(f"[{self.name}] Groq API error: {data['error']}")
                return None
            return data["choices"][0]["message"]["content"]
        except Exception as e:
            print(f"[{self.name}] LLM call failed: {e}")
            return None
    
    def _parse_json_response(self, response: str) -> Optional[Dict]:
        """Extract JSON from LLM response."""
        if not response:
            return None
        
        try:
            # Find JSON block in response
            json_start = response.find('{')
            json_end = response.rfind('}') + 1
            if json_start != -1 and json_end > json_start:
                json_str = response[json_start:json_end]
                return json.loads(json_str)
        except json.JSONDecodeError as e:
            print(f"[{self.name}] JSON parse failed: {e}")
        
        return None
    
    @abstractmethod
    def analyze(self, context: Dict) -> Dict:
        """
        Main analysis method - must be implemented by each agent.
        
        Args:
            context: Dictionary containing all relevant data for analysis
            
        Returns:
            Dictionary with agent's analysis results
        """
        pass
    
    def collaborate(self, other_agent_results: List[Dict]) -> Dict:
        """
        Process results from other agents and integrate insights.
        Default implementation just returns own analysis.
        Override in specialized agents for debate/consensus.
        """
        return {}
    
    def get_reasoning(self) -> str:
        """Return agent's reasoning trace for explainability."""
        return f"[{self.name}] Analysis completed based on {self.description}"


class AgentMessage:
    """Message format for inter-agent communication."""
    
    def __init__(self, sender: str, content: Dict, message_type: str = "analysis"):
        self.sender = sender
        self.content = content
        self.message_type = message_type  # "analysis", "challenge", "consensus"
        self.timestamp = None
    
    def to_dict(self) -> Dict:
        return {
            "sender": self.sender,
            "content": self.content,
            "type": self.message_type
        }
