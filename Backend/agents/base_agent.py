"""
Base Agent class for ORBIT AI multi-agent system.
All specialized agents inherit from this base class.
"""
import os
import json
from typing import Dict, List, Optional, Any
from abc import ABC, abstractmethod

try:
    import google.generativeai as genai
    GEMINI_AVAILABLE = True
except ImportError:
    GEMINI_AVAILABLE = False


class BaseAgent(ABC):
    """Abstract base class for all ORBIT AI agents."""
    
    def __init__(self, name: str, description: str):
        self.name = name
        self.description = description
        self.gemini_model = None
        self._initialize_llm()
    
    def _initialize_llm(self):
        """Initialize Gemini LLM if available."""
        if GEMINI_AVAILABLE:
            api_key = os.getenv("GEMINI_API_KEY") or os.getenv("GOOGLE_API_KEY")
            if api_key:
                genai.configure(api_key=api_key)
                self.gemini_model = genai.GenerativeModel("gemini-1.5-flash")
    
    def _call_llm(self, prompt: str) -> Optional[str]:
        """Call the LLM with a prompt and return the response."""
        if not self.gemini_model:
            return None
        
        try:
            response = self.gemini_model.generate_content(prompt)
            return response.text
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
