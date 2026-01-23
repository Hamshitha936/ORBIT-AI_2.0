import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Map, Target, TrendingUp, RefreshCw, Play, Check, Clock, AlertTriangle,
    ChevronRight, Zap, Brain, GitBranch, ArrowRight, Sparkles, User, Loader,
    Shield, BarChart3, Route, AlertCircle, Eye
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import AgentConversation from '../components/AgentConversation';
import './DashboardPage.css';

// What-If Scenarios available
const whatIfScenarios = [
    { id: 'skill_delay', label: 'Skill Delayed', description: 'What if a key skill takes 2 more weeks?' },
    { id: 'market_shift', label: 'Market Shift', description: 'What if market demand changes?' },
    { id: 'academic_setback', label: 'Academic Setback', description: 'What if GPA drops slightly?' }
];

// Mock analysis result after agents complete
const mockAnalysisResult = {
    selectedScenario: {
        id: 'scenario_1',
        target_role: 'ML Engineer',
        role_id: 'ml-engineer',
        probability_of_success: 0.85,
        time_to_achieve_months: 18,
        risk_level: 'low',
        market_outlook: 'growing rapidly'
    },
    roadmap: {
        title: 'Roadmap to ML Engineer',
        total_duration_months: 18,
        steps: [
            {
                step_number: 1,
                milestone: 'Master ML Fundamentals',
                duration_weeks: 8,
                status: 'current',
                actions: ['Complete ML specialization', 'Learn Scikit-learn', 'Build 3 ML projects'],
                resources: ['Coursera ML Course', 'Fast.ai'],
                skills_covered: ['machine-learning', 'python', 'statistics'],
                why_it_matters: 'Foundation for all ML engineering work'
            },
            {
                step_number: 2,
                milestone: 'Deep Learning Mastery',
                duration_weeks: 10,
                status: 'upcoming',
                actions: ['Master TensorFlow/PyTorch', 'Build neural networks', 'CNN & RNN projects'],
                resources: ['Deep Learning Specialization', 'PyTorch tutorials'],
                skills_covered: ['deep-learning', 'tensorflow', 'pytorch'],
                why_it_matters: 'Required for 80% of ML Engineer roles'
            },
            {
                step_number: 3,
                milestone: 'MLOps & Production',
                duration_weeks: 6,
                status: 'upcoming',
                actions: ['Learn Docker & K8s', 'CI/CD for ML', 'Model deployment'],
                resources: ['MLOps Zoomcamp', 'Kubeflow docs'],
                skills_covered: ['mlops', 'docker', 'kubernetes'],
                why_it_matters: 'Differentiates ML Engineers from Data Scientists'
            },
            {
                step_number: 4,
                milestone: 'Portfolio Projects',
                duration_weeks: 8,
                status: 'upcoming',
                actions: ['End-to-end ML project', 'Kaggle competitions', 'Open source contribution'],
                resources: ['Kaggle', 'GitHub'],
                skills_covered: ['portfolio', 'collaboration'],
                why_it_matters: 'Proves you can deliver production ML systems'
            },
            {
                step_number: 5,
                milestone: 'Job Preparation',
                duration_weeks: 4,
                status: 'upcoming',
                actions: ['ML system design prep', 'Coding interviews', 'Apply to positions'],
                resources: ['LeetCode', 'Mock interviews'],
                skills_covered: ['interviewing', 'networking'],
                why_it_matters: 'Final push to land your ML Engineer role'
            }
        ]
    },
    riskAnalysis: {
        summary: 'ML Engineer path shows high resilience with 0.78 score. Python + SQL foundation provides strong base. Primary risk: rapid technology evolution in AI field.',
        recommendations: [
            'Prioritize PyTorch over TensorFlow for emerging AI work',
            'Build projects with LLM integration for market relevance',
            'Start networking on LinkedIn early in journey'
        ]
    },
    scenarios: [
        { id: 'scenario_1', target_role: 'ML Engineer', probability_of_success: 0.85 },
        { id: 'scenario_2', target_role: 'Data Scientist', probability_of_success: 0.75 },
        { id: 'scenario_3', target_role: 'Backend Developer', probability_of_success: 0.70 },
        { id: 'scenario_4', target_role: 'DevOps Engineer', probability_of_success: 0.65 }
    ]
};

// Mock simulation results
const mockSimulations = {
    skill_delay: {
        impact: 'moderate',
        severity: 0.35,
        outcome: 'Timeline extends by 2 weeks. Deep learning module has buffer time that can absorb this delay.',
        recovery_strategy: 'Use parallel learning tracks for Python refresher alongside ML fundamentals.'
    },
    market_shift: {
        impact: 'minimal',
        severity: 0.15,
        outcome: 'ML Engineer demand remains strong even with market adjustments. LLM skills become even more valuable.',
        recovery_strategy: 'Add Generative AI module to roadmap for maximum market alignment.'
    },
    academic_setback: {
        impact: 'moderate',
        severity: 0.30,
        outcome: 'GPA drop has limited impact for ML roles. Portfolio and practical skills matter more.',
        recovery_strategy: 'Focus on building impressive GitHub portfolio to offset academic concerns.'
    }
};

function DashboardPage() {
    const navigate = useNavigate();
    const { user, profileCompleted, isLoading: authLoading } = useAuth();
    const [profile, setProfile] = useState(null);
    const [expandedStep, setExpandedStep] = useState(1);
    const [activeScenario, setActiveScenario] = useState(null);
    const [showReroute, setShowReroute] = useState(false);

    // Analysis state
    const [analysisPhase, setAnalysisPhase] = useState('agents'); // 'agents', 'dashboard'
    const [analysisData, setAnalysisData] = useState(null);
    const [simulationResult, setSimulationResult] = useState(null);
    const [agentInsights, setAgentInsights] = useState([]);
    const [showAgentPanel, setShowAgentPanel] = useState(false);

    useEffect(() => {
        if (user) {
            setProfile({
                name: user.full_name || 'Student',
                skills: user.skills || ['python', 'javascript', 'sql'],
                cgpa: user.cgpa || '8.0',
                interests: user.area_of_interest || ['machine learning', 'data science'],
                yearsToGraduation: '2'
            });
        }
    }, [user]);

    const handleAgentsComplete = () => {
        setTimeout(() => {
            setAnalysisData(mockAnalysisResult);
            setAgentInsights([
                { agent: 'Scenario Generator', output_summary: 'Created 4 career futures' },
                { agent: 'Risk Analyst', output_summary: 'ML path shows 0.78 resilience' },
                { agent: 'What-If Simulator', output_summary: 'Survives all disruption scenarios' },
                { agent: 'Roadmap Planner', output_summary: '18-month plan created' }
            ]);
            setAnalysisPhase('dashboard');
        }, 500);
    };

    const handleWhatIf = (scenarioId) => {
        if (activeScenario === scenarioId) {
            setActiveScenario(null);
            setSimulationResult(null);
            return;
        }

        setActiveScenario(scenarioId);
        // Show mock simulation result
        setTimeout(() => {
            setSimulationResult(mockSimulations[scenarioId]);
        }, 800);
    };

    const handleReanalyze = () => {
        setAnalysisPhase('agents');
        setAnalysisData(null);
        setShowAgentPanel(false);
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'completed': return <Check size={16} />;
            case 'current': return <Play size={16} />;
            default: return <Clock size={16} />;
        }
    };

    const getImpactColor = (impact) => {
        switch (impact) {
            case 'minimal': return '#22c55e';
            case 'moderate': return '#f59e0b';
            case 'significant': return '#ef4444';
            case 'severe': return '#dc2626';
            default: return '#94a3b8';
        }
    };

    if (authLoading) {
        return (
            <div className="dashboard-page">
                <div className="loading-container" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div className="simulation-loading" style={{ textAlign: 'center' }}>
                        <RefreshCw className="spinning" size={32} />
                        <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>Authenticating...</p>
                    </div>
                </div>
            </div>
        );
    }

    if (!profileCompleted) {
        return (
            <div className="dashboard-page">
                <div className="dashboard-container">
                    <motion.div
                        className="incomplete-profile-view glass-card"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div className="incomplete-header">
                            <AlertCircle size={48} className="warning-icon" />
                            <h1>Personalized Roadmap Locked</h1>
                            <p>Complete your academic profile to unlock ORBIT AI agents and your career roadmap.</p>
                        </div>

                        <div className="benefits-grid">
                            <div className="benefit-item">
                                <Brain size={24} />
                                <h3>Multi-Agent Analysis</h3>
                                <p>Watch our agents debate and simulate your career futures.</p>
                            </div>
                            <div className="benefit-item">
                                <Map size={24} />
                                <h3>Adaptive Roadmap</h3>
                                <p>A step-by-step path that pivots with market trends.</p>
                            </div>
                            <div className="benefit-item">
                                <GitBranch size={24} />
                                <h3>What-If Simulations</h3>
                                <p>Test how setbacks or market shifts impact your journey.</p>
                            </div>
                        </div>

                        <div className="incomplete-actions">
                            <button
                                className="btn btn-primary btn-lg"
                                onClick={() => navigate('/academic-profile')}
                            >
                                Complete My Profile
                                <ArrowRight size={20} />
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>
        );
    }

    // Show agent conversation during analysis
    if (analysisPhase === 'agents') {
        return (
            <div className="dashboard-page">
                <div className="dashboard-container">
                    <div className="analysis-header">
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <h1>ORBIT AI Analyzing Your Career Path</h1>
                            <p>Watch our AI agents collaborate in real-time</p>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                    >
                        <AgentConversation
                            profile={profile}
                            onComplete={handleAgentsComplete}
                            isVisible={true}
                        />
                    </motion.div>
                </div>
            </div>
        );
    }

    const { selectedScenario, roadmap, riskAnalysis, scenarios } = analysisData || mockAnalysisResult;

    return (
        <div className="dashboard-page">
            <div className="dashboard-container">
                {/* Header */}
                <div className="dashboard-header">
                    <div className="header-left">
                        <h1>Career Dashboard</h1>
                        <p>Powered by ORBIT AI Multi-Agent System</p>
                    </div>
                    <div className="header-right">
                        <button
                            className="view-agents-btn"
                            onClick={() => setShowAgentPanel(!showAgentPanel)}
                        >
                            <Eye size={16} />
                            {showAgentPanel ? 'Hide' : 'View'} Agents
                        </button>
                        <span className="live-badge">
                            <Sparkles size={12} />
                            AI-Powered
                        </span>
                        {profile && (
                            <div className="user-info">
                                <User size={16} />
                                <span>{profile.name || 'Student'}</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Agent Insights Banner */}
                {agentInsights.length > 0 && (
                    <motion.div
                        className="agent-insights-banner"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <Brain size={18} />
                        <div className="insights-text">
                            <strong>AI Reasoning:</strong> {agentInsights.map(i => i.output_summary).join(' → ')}
                        </div>
                    </motion.div>
                )}

                {/* Collapsible Agent Panel */}
                <AnimatePresence>
                    {showAgentPanel && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="agent-panel-wrapper"
                        >
                            <AgentConversation
                                profile={profile}
                                isVisible={false}
                            />
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="dashboard-grid">
                    {/* Left Panel - Career Roadmap */}
                    <motion.div
                        className="roadmap-panel glass-card"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="panel-header">
                            <div className="panel-title">
                                <Map size={20} />
                                <h2>Career Roadmap</h2>
                            </div>
                            <div className="destination-badge">
                                <Target size={14} />
                                <span>{selectedScenario?.target_role || 'Your Goal'}</span>
                            </div>
                        </div>

                        {/* Scenario Selection */}
                        {scenarios && scenarios.length > 1 && (
                            <div className="scenario-selector">
                                <span className="selector-label">Alternative Paths:</span>
                                <div className="scenario-chips">
                                    {scenarios.slice(0, 4).map((sc) => (
                                        <button
                                            key={sc.id}
                                            className={`scenario-chip ${selectedScenario?.id === sc.id ? 'active' : ''}`}
                                        >
                                            {sc.target_role}
                                            <span className="chip-badge">{Math.round(sc.probability_of_success * 100)}%</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Progress Overview */}
                        <div className="progress-overview">
                            <div className="progress-label">
                                <span>Journey Progress</span>
                                <span>10%</span>
                            </div>
                            <div className="progress-bar">
                                <div
                                    className="progress-bar-fill"
                                    style={{ width: '10%' }}
                                ></div>
                            </div>
                        </div>

                        {/* Risk & Timeline Summary */}
                        <div className="scenario-summary">
                            <div className="summary-item">
                                <Shield size={14} />
                                <span>Risk: <strong>{selectedScenario?.risk_level || 'low'}</strong></span>
                            </div>
                            <div className="summary-item">
                                <Clock size={14} />
                                <span>Timeline: <strong>{roadmap?.total_duration_months || 18} months</strong></span>
                            </div>
                            <div className="summary-item">
                                <TrendingUp size={14} />
                                <span>Market: <strong>{selectedScenario?.market_outlook}</strong></span>
                            </div>
                        </div>

                        {/* Adaptive Message */}
                        <div className="adaptive-message">
                            <RefreshCw size={16} />
                            <span>This roadmap adapts as your profile and market conditions change.</span>
                        </div>

                        {/* Roadmap Steps */}
                        <div className="roadmap-steps">
                            {roadmap?.steps?.map((step, index) => (
                                <motion.div
                                    key={step.step_number}
                                    className={`roadmap-step ${step.status} ${expandedStep === step.step_number ? 'expanded' : ''}`}
                                    onClick={() => setExpandedStep(expandedStep === step.step_number ? null : step.step_number)}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <div className="step-header">
                                        <div className="step-indicator">
                                            <div className={`step-number ${step.status}`}>
                                                {getStatusIcon(step.status)}
                                            </div>
                                            {index < roadmap.steps.length - 1 && (
                                                <div className={`step-connector ${step.status === 'completed' ? 'completed' : ''}`}></div>
                                            )}
                                        </div>
                                        <div className="step-info">
                                            <h4>{step.milestone}</h4>
                                            <div className="step-meta">
                                                <span className={`status-badge ${step.status}`}>
                                                    {step.status === 'current' ? 'In Progress' : step.status === 'completed' ? 'Completed' : 'Upcoming'}
                                                </span>
                                                <span className="duration"><Clock size={12} /> {step.duration_weeks} weeks</span>
                                            </div>
                                        </div>
                                        <ChevronRight size={18} className="expand-icon" />
                                    </div>

                                    <AnimatePresence>
                                        {expandedStep === step.step_number && (
                                            <motion.div
                                                className="step-details"
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                exit={{ opacity: 0, height: 0 }}
                                                transition={{ duration: 0.3 }}
                                            >
                                                {step.why_it_matters && (
                                                    <div className="why-matters">
                                                        <Brain size={14} />
                                                        <span>{step.why_it_matters}</span>
                                                    </div>
                                                )}
                                                <div className="actions-list">
                                                    <h5>Action Items</h5>
                                                    <ul>
                                                        {step.actions?.map((action, i) => (
                                                            <li key={i}>
                                                                <span className="action-bullet"></span>
                                                                {action}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                                {step.resources && (
                                                    <div className="resources-list">
                                                        <h5>Resources</h5>
                                                        <div className="resource-tags">
                                                            {step.resources.map((resource, i) => (
                                                                <span key={i} className="tag resource">{resource}</span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                                {step.skills_covered && (
                                                    <div className="skills-list">
                                                        <h5>Skills to Gain</h5>
                                                        <div className="skills-tags">
                                                            {step.skills_covered.map((skill, i) => (
                                                                <span key={i} className="tag">{skill}</span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Panel - Intelligence Panel */}
                    <div className="intelligence-panel">
                        {/* What-If Simulation */}
                        <motion.div
                            className="panel-card glass-card"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                        >
                            <div className="panel-header">
                                <div className="panel-title">
                                    <GitBranch size={20} />
                                    <h3>What-If Simulation</h3>
                                </div>
                                <span className="live-badge">AI-Powered</span>
                            </div>

                            <p className="panel-description">
                                Test how disruptions affect your career path
                            </p>

                            <div className="scenario-toggles">
                                {whatIfScenarios.map((scenario) => (
                                    <button
                                        key={scenario.id}
                                        className={`scenario-toggle ${activeScenario === scenario.id ? 'active' : ''}`}
                                        onClick={() => handleWhatIf(scenario.id)}
                                    >
                                        <div className="toggle-header">
                                            <span className="toggle-label">{scenario.label}</span>
                                            <div className={`toggle-switch ${activeScenario === scenario.id ? 'on' : ''}`}>
                                                <div className="toggle-knob"></div>
                                            </div>
                                        </div>
                                        <span className="toggle-desc">{scenario.description}</span>
                                    </button>
                                ))}
                            </div>

                            <AnimatePresence>
                                {simulationResult && (
                                    <motion.div
                                        className="scenario-result"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        style={{ borderLeftColor: getImpactColor(simulationResult.impact) }}
                                    >
                                        <div className="result-header">
                                            <AlertTriangle size={16} style={{ color: getImpactColor(simulationResult.impact) }} />
                                            <span
                                                className="impact-badge"
                                                style={{ background: getImpactColor(simulationResult.impact) }}
                                            >
                                                {simulationResult.impact} impact
                                            </span>
                                        </div>
                                        <p>{simulationResult.outcome}</p>
                                        {simulationResult.recovery_strategy && (
                                            <div className="recovery-strategy">
                                                <Route size={14} />
                                                <span><strong>Recovery:</strong> {simulationResult.recovery_strategy}</span>
                                            </div>
                                        )}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>

                        {/* Risk Analysis */}
                        {riskAnalysis && (
                            <motion.div
                                className="panel-card glass-card"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                            >
                                <div className="panel-header">
                                    <div className="panel-title">
                                        <Shield size={20} />
                                        <h3>Risk Analysis</h3>
                                    </div>
                                    <span className="live-badge">Live</span>
                                </div>

                                <div className="risk-summary">
                                    <p>{riskAnalysis.summary}</p>
                                </div>

                                <div className="recommendations">
                                    <h5>Recommendations</h5>
                                    <ul>
                                        {riskAnalysis.recommendations.slice(0, 3).map((rec, i) => (
                                            <li key={i}>{rec}</li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        )}

                        {/* Re-Route Button */}
                        <motion.div
                            className="panel-card glass-card reroute-card"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                        >
                            <div className="panel-header">
                                <div className="panel-title">
                                    <Zap size={20} />
                                    <h3>Dynamic Re-Routing</h3>
                                </div>
                            </div>

                            <p className="panel-description">
                                Hit a roadblock? ORBIT AI will recalculate your path.
                            </p>

                            <button
                                className="btn btn-primary reroute-btn"
                                onClick={() => setShowReroute(true)}
                            >
                                <RefreshCw size={18} />
                                Request Re-Route
                            </button>

                            {showReroute && (
                                <motion.div
                                    className="reroute-message"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                >
                                    <Check size={16} />
                                    <span>Re-routing initiated! Agents are recalculating...</span>
                                </motion.div>
                            )}
                        </motion.div>

                        {/* Re-Analyze Button */}
                        <motion.button
                            className="refresh-analysis-btn"
                            onClick={handleReanalyze}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <Brain size={16} />
                            Watch Agents Analyze Again
                        </motion.button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DashboardPage;
