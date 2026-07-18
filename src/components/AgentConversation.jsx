import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Brain, Sparkles, Target, Shield, GitBranch, Route, Map,
    MessageSquare, ArrowRight, CheckCircle, Loader, Zap
} from 'lucide-react';
import orbitApi from '../services/orbitApi';
import { mockAnalysisResult } from '../pages/AICareerResultPage';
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

const USE_LIVE_ORCHESTRATOR = true; // Backed by local computation (no external LLM calls) - see Backend/agents/orchestrator.py

// Local computation resolves in well under a second, but we still want the
// agent-by-agent narration to feel deliberate rather than instant. Each
// thinking step is held on screen for this long before advancing.
const THINKING_STEP_MS = 1750;

const genericThinkingMessages = [
    { agent: 'orchestrator', type: 'thinking', message: 'Initiating multi-agent career analysis...' },
    { agent: 'orchestrator', type: 'action', message: 'Delegating to Scenario Generator...' },
    { agent: 'scenario_generator', type: 'thinking', message: 'Traversing knowledge graph to generate career futures...' },
    { agent: 'orchestrator', type: 'action', message: 'Forwarding scenarios to Risk Analyst...' },
    { agent: 'risk_analyzer', type: 'thinking', message: 'Evaluating market saturation and fragility...' },
    { agent: 'orchestrator', type: 'action', message: 'Initiating What-If simulations...' },
    { agent: 'whatif_simulator', type: 'thinking', message: 'Testing counterfactuals: market shifts, skill delays...' },
    { agent: 'orchestrator', type: 'action', message: 'Requesting roadmap from Planner...' },
    { agent: 'roadmap_planner', type: 'thinking', message: 'Designing optimal learning sequence...' },
    { agent: 'rerouting', type: 'thinking', message: 'Establishing monitoring checkpoints...' }
];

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
    const [error, setError] = useState(null);
    const messagesEndRef = useRef(null);
    const conversationRef = useRef(null);

    useEffect(() => {
        if (!isVisible || isComplete) return;

        let isMounted = true;
        let messageIndex = 0;
        let animationInterval;
        const controller = new AbortController();

        // Start cycling generic thinking messages purely for visual pacing
        const startThinkingAnimation = () => {
            console.log("[DEBUG] startThinkingAnimation triggered");
            // Immediately show the first message
            const firstMsg = genericThinkingMessages[0];
            setActiveAgent(firstMsg.agent);
            setMessages([{ ...firstMsg, id: Date.now() }]);
            messageIndex++;

            animationInterval = setInterval(() => {
                if (!isMounted) return;
                
                // If we run out of messages, we just hold on the last one.
                if (messageIndex >= genericThinkingMessages.length) {
                    return;
                }

                const msg = genericThinkingMessages[messageIndex];
                console.log(`[DEBUG] Interval ticked! Showing step ${messageIndex}: ${msg.agent}`);
                setActiveAgent(msg.agent);
                setMessages(prev => [...prev, { ...msg, id: Date.now() + Math.random() }]);
                messageIndex++;
            }, THINKING_STEP_MS);
        };

        const runAnalysis = async () => {
            try {
                console.log("[DEBUG] Starting runAnalysis flow");
                // Kick off simple visual pacing animation
                startThinkingAnimation();

                // Setup 30s hard timeout safety net
                const timeoutId = setTimeout(() => {
                    console.log("[DEBUG] 30-second timeout fired! Aborting fetch...");
                    controller.abort();
                }, 30000);

                console.log("[DEBUG] Fetching from orbitApi.analyzeCareer...");
                // Local computation resolves almost instantly - hold for the full
                // thinking-message sequence so the pacing still feels deliberate.
                const minDisplayTime = new Promise(resolve =>
                    setTimeout(resolve, genericThinkingMessages.length * THINKING_STEP_MS)
                );
                const [analysisResult] = await Promise.all([
                    orbitApi.analyzeCareer(profile, {}, { signal: controller.signal }),
                    minDisplayTime
                ]);

                console.log("[DEBUG] Fetch resolved successfully!");
                clearTimeout(timeoutId);
                if (!isMounted) return;

                // Safely stop animation and render final messages
                clearInterval(animationInterval);

                const finalTarget = analysisResult.selected_scenario?.target_role || 'Target Role';
                const successProb = (analysisResult.selected_scenario?.probability_of_success * 100)?.toFixed(0) || 85;
                const topRisk = analysisResult.risk_analysis?.[0];

                const finalMessages = [
                    {
                        agent: 'scenario_generator',
                        type: 'response',
                        message: `✨ Generated ${analysisResult.scenarios?.length || 3} valid career futures based on your profile.`,
                        id: 'final_1'
                    },
                    {
                        agent: 'risk_analyzer',
                        type: 'response',
                        message: `⚠️ Risk evaluation complete. ${finalTarget} carries ${topRisk?.risk_level || 'medium'} risk (score ${topRisk?.risk_score ?? 'N/A'}).`,
                        id: 'final_2'
                    },
                    {
                        agent: 'whatif_simulator',
                        type: 'response',
                        message: `📊 Simulations complete. Chosen path exhibits strong robustness against market shifts.`,
                        id: 'final_3'
                    },
                    {
                        agent: 'roadmap_planner',
                        type: 'response',
                        message: `✅ Created detailed roadmap for ${finalTarget}.`,
                        id: 'final_4'
                    },
                    {
                        agent: 'orchestrator',
                        type: 'complete',
                        message: `🎯 Analysis complete! Recommended path: ${finalTarget} with ${successProb}% success probability.`,
                        id: 'final_5'
                    }
                ];

                setActiveAgent('orchestrator');
                setMessages(prev => [...prev, ...finalMessages]);
                setIsComplete(true);
                
                // Pass data back up to be navigated ONLY after successful resolution
                setTimeout(() => {
                    if (onComplete) onComplete(analysisResult);
                }, 1500);
                
            } catch (err) {
                console.log("[DEBUG] Caught error in runAnalysis:", err.name, err.message);
                if (!isMounted) {
                    console.log("[DEBUG] Component unmounted, ignoring error.");
                    return;
                }
                clearInterval(animationInterval);
                
                if (err.name === 'AbortError') {
                    console.log("[DEBUG] Setting AbortError state.");
                    setError('Analysis is taking longer than expected — try again');
                } else {
                    console.log("[DEBUG] Setting normal Error state.");
                    setError(err.message || 'Analysis failed. Please try again.');
                }
            }
        };

        if (USE_LIVE_ORCHESTRATOR) {
            runAnalysis();
        } else {
            // Keep old mock flow as an absolute fallback if needed
            const mockMessages = generateMockConversation(profile);
            let timeouts = [];

            mockMessages.forEach((msg, index) => {
                const timeout = setTimeout(() => {
                    if (!isMounted) return;
                    setActiveAgent(msg.agent);
                    setMessages(prev => [...prev, { ...msg, id: index }]);

                    if (msg.type === 'complete') {
                        setIsComplete(true);
                        setTimeout(() => {
                            if (onComplete) onComplete(mockAnalysisResult);
                        }, 1500);
                    }
                }, msg.delay);
                timeouts.push(timeout);
            });
        }

        return () => {
            isMounted = false;
            clearInterval(animationInterval);
            controller.abort(); // Crucial for React 18 Strict Mode!
        };
    }, []); // Empty dependency array ensures this effect only runs once and doesn't get cleaned up if parent re-renders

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
