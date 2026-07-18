import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Brain, Sparkles, Target, Shield, GitBranch, Route, Map,
    MessageSquare, ArrowRight, CheckCircle, Loader, Zap
} from 'lucide-react';
import './AgentConversation.css';

// Agent definitions with personalities
const AGENTS = {
    orchestrator: {
        id: 'orchestrator',
        name: 'ORBIT Orchestrator',
        role: 'Coordinator',
        icon: Brain,
        color: '#a855f7',
        gradient: 'linear-gradient(135deg, #a855f7, #6366f1)'
    },
    scenario_generator: {
        id: 'scenario_generator',
        name: 'Scenario Generator',
        role: 'Future Explorer',
        icon: Target,
        color: '#22c55e',
        gradient: 'linear-gradient(135deg, #22c55e, #10b981)'
    },
    risk_analyzer: {
        id: 'risk_analyzer',
        name: 'Risk Analyst',
        role: 'Risk Evaluator',
        icon: Shield,
        color: '#f59e0b',
        gradient: 'linear-gradient(135deg, #f59e0b, #d97706)'
    },
    whatif_simulator: {
        id: 'whatif_simulator',
        name: 'What-If Simulator',
        role: 'Scenario Tester',
        icon: GitBranch,
        color: '#06b6d4',
        gradient: 'linear-gradient(135deg, #06b6d4, #0891b2)'
    },
    roadmap_planner: {
        id: 'roadmap_planner',
        name: 'Roadmap Planner',
        role: 'Path Designer',
        icon: Map,
        color: '#ec4899',
        gradient: 'linear-gradient(135deg, #ec4899, #db2777)'
    },
    rerouting: {
        id: 'rerouting',
        name: 'Re-Routing Navigator',
        role: 'Adaptive Guide',
        icon: Route,
        color: '#e8714a',
        gradient: 'linear-gradient(135deg, #e8714a, #dc2626)'
    }
};

// Mock conversation messages for demo
const generateMockConversation = (profile) => [
    {
        agent: 'orchestrator',
        type: 'thinking',
        message: `Received profile for ${profile?.name || 'student'}. Initiating multi-agent analysis...`,
        delay: 0
    },
    {
        agent: 'orchestrator',
        type: 'action',
        message: '📡 Delegating to Scenario Generator...',
        delay: 800
    },
    {
        agent: 'scenario_generator',
        type: 'thinking',
        message: `Analyzing skills: ${profile?.skills?.join(', ') || 'python, sql'}. Traversing knowledge graph...`,
        delay: 1500
    },
    {
        agent: 'scenario_generator',
        type: 'response',
        message: '✨ Generated 4 career futures: ML Engineer (75% match), Data Scientist (70%), Full Stack (65%), DevOps (60%)',
        delay: 3000
    },
    {
        agent: 'orchestrator',
        type: 'action',
        message: '🔄 Forwarding scenarios to Risk Analyst...',
        delay: 3800
    },
    {
        agent: 'risk_analyzer',
        type: 'thinking',
        message: 'Evaluating market saturation, dependency chains, and failure points...',
        delay: 4500
    },
    {
        agent: 'risk_analyzer',
        type: 'response',
        message: '⚠️ ML Engineer: High resilience (0.78). Data Scientist: Medium risk from market saturation. Recommending ML path.',
        delay: 6000
    },
    {
        agent: 'orchestrator',
        type: 'action',
        message: '🧪 Initiating What-If simulations...',
        delay: 6800
    },
    {
        agent: 'whatif_simulator',
        type: 'thinking',
        message: 'Testing counterfactuals: skill delays, market shifts, academic setbacks...',
        delay: 7500
    },
    {
        agent: 'whatif_simulator',
        type: 'response',
        message: '📊 ML Engineer survives 3/3 disruption scenarios. Path robustness: 85%. Strong choice!',
        delay: 9000
    },
    {
        agent: 'orchestrator',
        type: 'action',
        message: '🗺️ Requesting roadmap from Planner...',
        delay: 9800
    },
    {
        agent: 'roadmap_planner',
        type: 'thinking',
        message: 'Designing optimal learning sequence with prerequisite ordering...',
        delay: 10500
    },
    {
        agent: 'roadmap_planner',
        type: 'response',
        message: '✅ Created 5-step roadmap: (1) ML Fundamentals → (2) Deep Learning → (3) MLOps → (4) Projects → (5) Job Prep. Timeline: 18 months',
        delay: 12000
    },
    {
        agent: 'rerouting',
        type: 'response',
        message: '🛡️ Monitoring activated. Will alert if path deviation detected or market changes.',
        delay: 13000
    },
    {
        agent: 'orchestrator',
        type: 'complete',
        message: '🎯 Analysis complete! Recommended path: ML Engineer with 85% success probability.',
        delay: 14000
    }
];

function AgentConversation({ profile, onComplete, isVisible = true }) {
    const [messages, setMessages] = useState([]);
    const [activeAgent, setActiveAgent] = useState(null);
    const [isComplete, setIsComplete] = useState(false);
    const messagesEndRef = useRef(null);
    const conversationRef = useRef(null);

    useEffect(() => {
        if (!isVisible) return;

        const mockMessages = generateMockConversation(profile);
        let timeouts = [];

        mockMessages.forEach((msg, index) => {
            const timeout = setTimeout(() => {
                setActiveAgent(msg.agent);
                setMessages(prev => [...prev, { ...msg, id: index }]);

                if (msg.type === 'complete') {
                    setIsComplete(true);
                    setTimeout(() => {
                        if (onComplete) onComplete();
                    }, 1500);
                }
            }, msg.delay);

            timeouts.push(timeout);
        });

        return () => timeouts.forEach(t => clearTimeout(t));
    }, [isVisible, profile]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const renderAgentIcon = (agentId) => {
        const agent = AGENTS[agentId];
        if (!agent) return null;
        const Icon = agent.icon;
        return (
            <div
                className="agent-avatar"
                style={{ background: agent.gradient }}
            >
                <Icon size={18} />
            </div>
        );
    };

    return (
        <div className={`agent-conversation ${isComplete ? 'complete' : ''}`}>
            <div className="conversation-header">
                <div className="header-title">
                    <Brain size={20} />
                    <h3>Agent Collaboration</h3>
                </div>
                <div className="agent-indicators">
                    {Object.values(AGENTS).map(agent => (
                        <motion.div
                            key={agent.id}
                            className={`agent-indicator ${activeAgent === agent.id ? 'active' : ''}`}
                            style={{
                                borderColor: activeAgent === agent.id ? agent.color : 'transparent',
                                background: activeAgent === agent.id ? `${agent.color}20` : 'transparent'
                            }}
                            animate={activeAgent === agent.id ? { scale: [1, 1.1, 1] } : {}}
                            transition={{ repeat: Infinity, duration: 1 }}
                        >
                            {renderAgentIcon(agent.id)}
                            <span className="indicator-name">{agent.name.split(' ')[0]}</span>
                            {activeAgent === agent.id && (
                                <motion.span
                                    className="thinking-dot"
                                    animate={{ opacity: [0.3, 1, 0.3] }}
                                    transition={{ repeat: Infinity, duration: 0.8 }}
                                />
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>

            <div className="conversation-messages" ref={conversationRef}>
                <AnimatePresence>
                    {messages.map((msg, index) => {
                        const agent = AGENTS[msg.agent];
                        return (
                            <motion.div
                                key={msg.id}
                                className={`message ${msg.type}`}
                                initial={{ opacity: 0, x: -20, y: 10 }}
                                animate={{ opacity: 1, x: 0, y: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                <div className="message-avatar">
                                    {renderAgentIcon(msg.agent)}
                                </div>
                                <div className="message-content">
                                    <div className="message-header">
                                        <span
                                            className="agent-name"
                                            style={{ color: agent?.color }}
                                        >
                                            {agent?.name}
                                        </span>
                                        <span className="agent-role">{agent?.role}</span>
                                    </div>
                                    <div
                                        className={`message-body ${msg.type}`}
                                        style={{
                                            borderLeftColor: agent?.color,
                                            background: msg.type === 'complete'
                                                ? 'linear-gradient(135deg, rgba(34, 197, 94, 0.15), rgba(16, 185, 129, 0.1))'
                                                : undefined
                                        }}
                                    >
                                        {msg.type === 'thinking' && (
                                            <Loader size={14} className="thinking-icon spinning" />
                                        )}
                                        {msg.type === 'action' && (
                                            <ArrowRight size={14} className="action-icon" />
                                        )}
                                        {msg.type === 'response' && (
                                            <MessageSquare size={14} className="response-icon" />
                                        )}
                                        {msg.type === 'complete' && (
                                            <CheckCircle size={14} className="complete-icon" />
                                        )}
                                        <span>{msg.message}</span>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
                <div ref={messagesEndRef} />
            </div>

            {isComplete && (
                <motion.div
                    className="completion-banner"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <Sparkles size={18} />
                    <span>All agents have completed their analysis</span>
                    <Zap size={18} />
                </motion.div>
            )}
        </div>
    );
}

export default AgentConversation;
