import { useState, useEffect } from 'react';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Map, Target, TrendingUp, RefreshCw, Play, Check, Clock, AlertTriangle,
    ChevronRight, Zap, Brain, GitBranch, ArrowRight, Sparkles, User, Lock,
    Shield, BarChart3, ChevronDown
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import { useLocation } from 'react-router-dom';
import TranslatedText from '../components/TranslatedText';
import './AICareerResultPage.css';

// Mock analysis result 
export const mockAnalysisResult = {
    selectedScenario: {
        id: 'scenario_1',
        target_role: 'ML Engineer',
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
        summary: 'ML Engineer path shows high resilience with 0.78 score. Python + SQL foundation provides strong base.',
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

const whatIfScenarios = [
    { id: 'skill_delay', label: 'Skill Delayed', description: 'What if a key skill takes 2 more weeks?' },
    { id: 'market_shift', label: 'Market Shift', description: 'What if market demand changes?' },
    { id: 'academic_setback', label: 'Academic Setback', description: 'What if GPA drops slightly?' }
];

const mockSimulations = {
    skill_delay: {
        impact: 'moderate',
        outcome: 'Timeline extends by 2 weeks. Deep learning module has buffer time.',
        recovery: 'Use parallel learning tracks for Python refresher.'
    },
    market_shift: {
        impact: 'minimal',
        outcome: 'ML Engineer demand remains strong. LLM skills become more valuable.',
        recovery: 'Add Generative AI module to roadmap.'
    },
    academic_setback: {
        impact: 'moderate',
        outcome: 'GPA drop has limited impact. Portfolio matters more.',
        recovery: 'Focus on building impressive GitHub portfolio.'
    }
};

function AICareerResultPage() {
    const { user, profileCompleted, isLoading } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    
    console.log('AICareerResultPage mounted, location.state =', location.state);
    
    // Read from route state
    const analysisResult = location.state?.analysisResult;
    
    // If accessed directly without running analysis, redirect back to chat
    if (!analysisResult) {
        return <Navigate to="/ai-chat" replace />;
    }
    
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [expandedStep, setExpandedStep] = useState(1);
    const [activeScenario, setActiveScenario] = useState(null);
    const [simulationResult, setSimulationResult] = useState(null);

    const handleWhatIf = (scenarioId) => {
        if (activeScenario === scenarioId) {
            setActiveScenario(null);
            setSimulationResult(null);
            return;
        }
        setActiveScenario(scenarioId);

        // Read locally-computed simulation data: simulations[type] is a list of
        // {role, original_score, adjusted_score} ranked by scenario fit.
        const simList = analysisResult?.simulations?.[scenarioId] || [];
        const simData = simList[0];

        if (simData) {
            const delta = simData.adjusted_score - simData.original_score;
            const impact = Math.abs(delta) < 5 ? 'minimal' : Math.abs(delta) < 15 ? 'moderate' : 'significant';
            setTimeout(() => {
                setSimulationResult({
                    impact,
                    outcome: `${simData.role}'s match score shifts from ${simData.original_score}% to ${simData.adjusted_score}% under this disruption.`,
                    recovery: delta < 0
                        ? 'Diversify skills toward adjacent roles to stay resilient against this disruption.'
                        : 'This path remains resilient - continue as planned.'
                });
            }, 500);
        } else {
            setTimeout(() => {
                setSimulationResult({
                    impact: 'moderate',
                    outcome: 'Simulation data not available for this scenario.',
                    recovery: 'Continue with current roadmap.'
                });
            }, 500);
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'completed': return <Check size={16} />;
            case 'current': return <Play size={16} />;
            default: return <Clock size={16} />;
        }
    };

    // Show loading
    if (isLoading) {
        return (
            <div className="ai-result-page">
                <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
                <div className="page-content sidebar-collapsed">
                    <div className="loading-container">
                        <RefreshCw className="spinning" size={32} />
                        <p><TranslatedText>Loading...</TranslatedText></p>
                    </div>
                </div>
            </div>
        );
    }

    // Show locked state if profile not completed
    if (!profileCompleted) {
        return (
            <div className="ai-result-page">
                <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
                <div className={`page-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>
                    <div className="container">
                        <motion.div
                            className="locked-view glass-card"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <div className="locked-icon">
                                <Lock size={48} />
                            </div>
                            <h1><TranslatedText>AI Career Analysis Locked</TranslatedText></h1>
                            <p><TranslatedText>Complete your academic profile to unlock personalized career roadmap and AI analysis.</TranslatedText></p>

                            <div className="locked-features">
                                <div className="feature">
                                    <Map size={24} />
                                    <span><TranslatedText>5-Step Career Roadmap</TranslatedText></span>
                                </div>
                                <div className="feature">
                                    <GitBranch size={24} />
                                    <span><TranslatedText>What-If Simulations</TranslatedText></span>
                                </div>
                                <div className="feature">
                                    <Shield size={24} />
                                    <span><TranslatedText>Risk Analysis</TranslatedText></span>
                                </div>
                            </div>

                            <Link to="/academic-profile" className="btn btn-primary btn-lg">
                                <TranslatedText>Complete Profile</TranslatedText>
                                <ArrowRight size={20} />
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </div>
        );
    }

    // Extract from the local orchestrator response (agents/orchestrator.py::orchestrate).
    // selected_scenario/summary are derived server-side; scenarios/risk_analysis/roadmap
    // are the raw per-agent outputs, so we reshape them here for this page's layout.
    const selectedScenario = analysisResult.selected_scenario || analysisResult.selectedScenario || {};

    // scenarios: [{role, match_score, data}]
    const scenarios = Array.isArray(analysisResult.scenarios) ? analysisResult.scenarios : [];

    // risk_analysis: [{role, risk_score, risk_level, factors}] - pick the entry for the
    // recommended role (falls back to the top-ranked one).
    const riskList = Array.isArray(analysisResult.risk_analysis) ? analysisResult.risk_analysis : [];
    const topRisk = riskList.find(r => r.role === selectedScenario.target_role) || riskList[0] || {};
    const riskAnalysis = {
        summary: analysisResult.summary ||
            `${selectedScenario.target_role || 'This path'} carries ${topRisk.risk_level || 'medium'} risk (score ${topRisk.risk_score ?? 'N/A'}/100).`
    };
    const safeMitigations = Array.isArray(topRisk.factors) ? topRisk.factors : [];

    // roadmap: [{skill, week_range, estimated_hours, order_index}] - wrap into the
    // step-card shape this page renders.
    const rawRoadmap = Array.isArray(analysisResult.roadmap) ? analysisResult.roadmap : [];
    const parseWeekRange = (weekRange) => {
        const match = /Week (\d+)-(\d+)/.exec(weekRange || '');
        return match ? [parseInt(match[1], 10), parseInt(match[2], 10)] : [1, 1];
    };
    const safeSteps = rawRoadmap.map((item, index) => {
        const [startWeek, endWeek] = parseWeekRange(item.week_range);
        return {
            step_number: index + 1,
            milestone: `Learn ${item.skill}`,
            status: index === 0 ? 'current' : 'upcoming',
            duration_weeks: Math.max(1, endWeek - startWeek + 1),
            actions: [
                `Study the fundamentals of ${item.skill}`,
                `Build a small practice project using ${item.skill}`,
                `Review and reinforce ${item.skill} through exercises`
            ],
            resources: [
                `Official documentation for ${item.skill}`,
                `A structured online course covering ${item.skill}`
            ],
            skills_covered: [item.skill],
            why_it_matters: `Skill ${index + 1} of ${rawRoadmap.length} toward becoming a ${selectedScenario.target_role || 'professional'} - budgeted ${item.estimated_hours}h.`
        };
    });
    const totalWeeks = rawRoadmap.reduce((max, item) => Math.max(max, parseWeekRange(item.week_range)[1]), 0);
    const roadmap = {
        title: `Roadmap to ${selectedScenario.target_role || 'Your Goal'}`,
        total_duration_months: totalWeeks ? Math.round((totalWeeks / 4.33) * 10) / 10 : 0,
        steps: safeSteps
    };

    return (
        <div className="ai-result-page">
            <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
            <div className={`page-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>
                <div className="container">
                    {/* Header */}
                    <motion.div
                        className="page-header"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div className="header-left">
                            <h1>
                                <BarChart3 size={28} />
                                <TranslatedText>Career Analysis Result</TranslatedText>
                            </h1>
                            <p><TranslatedText>Powered by ORBIT AI Multi-Agent System</TranslatedText></p>
                        </div>
                        <div className="header-right">
                            <span className="ai-badge">
                                <Sparkles size={14} />
                                <TranslatedText>AI-Powered</TranslatedText>
                            </span>
                            <span className="user-badge">
                                <User size={14} />
                                {user?.full_name || 'Student'}
                            </span>
                        </div>
                    </motion.div>

                    {/* AI Reasoning Banner */}
                    <motion.div
                        className="ai-reasoning-banner"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        <Brain size={18} />
                        <span>
                            <strong><TranslatedText>AI Reasoning:</TranslatedText></strong> <TranslatedText>{analysisResult.summary || "Analyzed profile, mapped scenarios, simulated disruptions, and built optimal roadmap."}</TranslatedText>
                        </span>
                    </motion.div>

                    <div className="result-grid">
                        {/* Career Roadmap Panel */}
                        <motion.div
                            className="roadmap-panel glass-card"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <div className="panel-header">
                                <div className="panel-title">
                                    <Map size={20} />
                                    <h2><TranslatedText>Career Roadmap</TranslatedText></h2>
                                </div>
                                <span className="role-badge">
                                    <Target size={14} />
                                    {selectedScenario.target_role}
                                </span>
                            </div>

                            {/* Alternative Paths */}
                            <div className="alternative-paths">
                                <span className="label"><TranslatedText>Alternative Paths:</TranslatedText></span>
                                <div className="paths-list">
                                    {scenarios.map((s, index) => (
                                        <span key={s?.role || index} className="path-tag">
                                            {s?.role || 'Alternative'} {s?.match_score ?? 75}%
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Progress */}
                            <div className="journey-progress">
                                <div className="progress-header">
                                    <span><TranslatedText>Journey Progress</TranslatedText></span>
                                    <span>10%</span>
                                </div>
                                <div className="progress-bar">
                                    <div className="progress-fill" style={{ width: '10%' }}></div>
                                </div>
                            </div>

                            {/* Stats */}
                            <div className="roadmap-stats">
                                <div className="stat">
                                    <Shield size={16} />
                                    <span><TranslatedText>Risk:</TranslatedText> <strong>{selectedScenario.risk_level || 'Low'}</strong></span>
                                </div>
                                <div className="stat">
                                    <Clock size={16} />
                                    <span><TranslatedText>Timeline:</TranslatedText> <strong>{roadmap.total_duration_months || 18} <TranslatedText>months</TranslatedText></strong></span>
                                </div>
                                <div className="stat">
                                    <TrendingUp size={16} />
                                    <span><TranslatedText>Market:</TranslatedText> <strong>{selectedScenario.market_outlook || 'Growing'}</strong></span>
                                </div>
                            </div>

                            {/* Adaptive Note */}
                            <div className="adaptive-note">
                                <RefreshCw size={14} />
                                <span><TranslatedText>This roadmap adapts as your profile and market conditions change.</TranslatedText></span>
                            </div>

                            {/* Roadmap Steps */}
                            <div className="roadmap-steps">
                                {safeSteps.map((step, stepIndex) => (
                                    <motion.div
                                        key={step?.step_number || stepIndex}
                                        className={`step-card ${step.status} ${expandedStep === step.step_number ? 'expanded' : ''}`}
                                        onClick={() => setExpandedStep(expandedStep === step.step_number ? null : step.step_number)}
                                    >
                                        <div className="step-header">
                                            <div className="step-indicator">
                                                <div className={`step-icon ${step.status}`}>
                                                    {getStatusIcon(step.status)}
                                                </div>
                                            </div>
                                            <div className="step-info">
                                                <h4>{step.milestone}</h4>
                                                <div className="step-meta">
                                                    <span className={`status-badge ${step.status}`}>
                                                        {step.status === 'current' ? <TranslatedText>In Progress</TranslatedText> : step.status}
                                                    </span>
                                                    <span className="duration">
                                                        <Clock size={12} /> {step.duration_weeks} <TranslatedText>weeks</TranslatedText>
                                                    </span>
                                                </div>
                                            </div>
                                            <ChevronDown size={18} className={`expand-icon ${expandedStep === step.step_number ? 'rotated' : ''}`} />
                                        </div>

                                        <AnimatePresence>
                                            {expandedStep === step.step_number && (
                                                <motion.div
                                                    className="step-details"
                                                    initial={{ opacity: 0, height: 0 }}
                                                    animate={{ opacity: 1, height: 'auto' }}
                                                    exit={{ opacity: 0, height: 0 }}
                                                >
                                                    <p className="why-matters">
                                                        <Zap size={14} />
                                                        {step.why_it_matters}
                                                    </p>
                                                    <div className="actions">
                                                        <h5><TranslatedText>Action Items</TranslatedText></h5>
                                                        <ul>
                                                            {(Array.isArray(step.actions) ? step.actions : []).map((action, i) => (
                                                                <li key={i}>{action}</li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                    <div className="resources">
                                                        <h5><TranslatedText>Resources</TranslatedText></h5>
                                                        <div className="resource-tags">
                                                            {(Array.isArray(step.resources) ? step.resources : []).map((r, i) => (
                                                                <span key={i} className="resource-tag">{r}</span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <div className="skills">
                                                        <h5><TranslatedText>Skills to Gain</TranslatedText></h5>
                                                        <div className="skill-tags">
                                                            {(Array.isArray(step.skills_covered) ? step.skills_covered : []).map((s, i) => (
                                                                <span key={i} className="skill-tag">{s}</span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Right Panel */}
                        <div className="right-panel">
                            {/* What-If Simulation */}
                            <motion.div
                                className="simulation-panel glass-card"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.4 }}
                            >
                                <div className="panel-header">
                                    <div className="panel-title">
                                        <GitBranch size={20} />
                                        <h3><TranslatedText>What-If Simulation</TranslatedText></h3>
                                    </div>
                                    <span className="ai-badge"><TranslatedText>AI-Powered</TranslatedText></span>
                                </div>
                                <p className="panel-desc"><TranslatedText>Test how disruptions affect your career path</TranslatedText></p>

                                <div className="scenarios-list">
                                    {whatIfScenarios.map(scenario => (
                                        <div
                                            key={scenario.id}
                                            className={`scenario-toggle ${activeScenario === scenario.id ? 'active' : ''}`}
                                            onClick={() => handleWhatIf(scenario.id)}
                                        >
                                            <div className="scenario-info">
                                                <span className="scenario-label">{scenario.label}</span>
                                                <span className="scenario-desc">{scenario.description}</span>
                                            </div>
                                            <div className={`toggle-switch ${activeScenario === scenario.id ? 'on' : ''}`}>
                                                <div className="toggle-knob"></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {simulationResult && (
                                    <motion.div
                                        className="simulation-result"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                    >
                                        <div className="result-row">
                                            <span className={`impact-badge ${simulationResult.impact}`}>
                                                {simulationResult.impact}
                                            </span>
                                            <span className="outcome">{simulationResult.outcome}</span>
                                        </div>
                                        <div className="recovery">
                                            <Sparkles size={14} />
                                            <strong><TranslatedText>Recovery:</TranslatedText></strong> {simulationResult.recovery}
                                        </div>
                                    </motion.div>
                                )}
                            </motion.div>

                            {/* Risk Analysis */}
                            <motion.div
                                className="risk-panel glass-card"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5 }}
                            >
                                <div className="panel-header">
                                    <div className="panel-title">
                                        <Shield size={20} />
                                        <h3><TranslatedText>Risk Analysis</TranslatedText></h3>
                                    </div>
                                    <span className="live-badge"><TranslatedText>Live</TranslatedText></span>
                                </div>

                                <p className="risk-summary">{riskAnalysis.summary}</p>

                                <div className="recommendations">
                                    <h5><TranslatedText>Risk Factors to Watch</TranslatedText></h5>
                                    <ul>
                                        {safeMitigations.map((rec, idx) => (
                                            <li key={idx}>
                                                <Target size={14} className="list-icon" />
                                                <span>{rec}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AICareerResultPage;
