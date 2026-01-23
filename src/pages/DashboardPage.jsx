import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Map, Target, TrendingUp, RefreshCw, Play, Check, Clock, AlertTriangle,
    ChevronRight, Zap, Brain, GitBranch, ArrowRight, Sparkles, User
} from 'lucide-react';
import './DashboardPage.css';

// Mock Roadmap Data
const mockRoadmap = {
    destination: 'Full Stack Developer',
    progress: 20,
    steps: [
        {
            id: 1,
            title: 'Foundation: Core Programming',
            status: 'current',
            duration: '4 weeks',
            actions: ['Complete JavaScript fundamentals', 'Learn Git version control', 'Build 2 mini-projects'],
            skills: ['JavaScript', 'Git', 'Problem Solving']
        },
        {
            id: 2,
            title: 'Frontend Mastery',
            status: 'upcoming',
            duration: '6 weeks',
            actions: ['Master React.js framework', 'Learn responsive design', 'Build portfolio website'],
            skills: ['React', 'CSS', 'UI/UX']
        },
        {
            id: 3,
            title: 'Backend Development',
            status: 'upcoming',
            duration: '5 weeks',
            actions: ['Learn Node.js & Express', 'Database fundamentals (SQL + MongoDB)', 'Build REST APIs'],
            skills: ['Node.js', 'SQL', 'MongoDB']
        },
        {
            id: 4,
            title: 'Full Stack Integration',
            status: 'upcoming',
            duration: '4 weeks',
            actions: ['Connect frontend to backend', 'Authentication & security', 'Deploy to cloud'],
            skills: ['DevOps', 'Security', 'Cloud']
        },
        {
            id: 5,
            title: 'Job-Ready Preparation',
            status: 'upcoming',
            duration: '3 weeks',
            actions: ['Build capstone project', 'Practice coding interviews', 'Create compelling resume'],
            skills: ['Interview Skills', 'Portfolio', 'Networking']
        }
    ]
};

// Market Trends Mock Data
const marketTrends = [
    { skill: 'AI/ML', trend: 'Rising', growth: '+45%' },
    { skill: 'Cloud Computing', trend: 'Stable', growth: '+30%' },
    { skill: 'Cybersecurity', trend: 'Rising', growth: '+40%' },
    { skill: 'React/Frontend', trend: 'Stable', growth: '+25%' }
];

// What-If Scenarios
const whatIfScenarios = [
    { id: 'skill-delay', label: 'Skill Delayed', description: 'What if you need 2 more weeks for React?' },
    { id: 'market-shift', label: 'Market Shift', description: 'What if AI demand increases 20%?' }
];

function DashboardPage() {
    const [profile, setProfile] = useState(null);
    const [expandedStep, setExpandedStep] = useState(1);
    const [activeScenario, setActiveScenario] = useState(null);
    const [showReroute, setShowReroute] = useState(false);

    useEffect(() => {
        const storedProfile = sessionStorage.getItem('orbitFullProfile');
        if (storedProfile) {
            setProfile(JSON.parse(storedProfile));
        }
    }, []);

    const getStatusIcon = (status) => {
        switch (status) {
            case 'completed': return <Check size={16} />;
            case 'current': return <Play size={16} />;
            default: return <Clock size={16} />;
        }
    };

    const handleWhatIf = (scenarioId) => {
        setActiveScenario(activeScenario === scenarioId ? null : scenarioId);
    };

    return (
        <div className="dashboard-page">
            <div className="dashboard-container">
                {/* Header */}
                <div className="dashboard-header">
                    <div className="header-left">
                        <h1>Career Dashboard</h1>
                        <p>Your personalized navigation is active</p>
                    </div>
                    <div className="header-right">
                        <span className="simulated-badge">
                            <Sparkles size={12} />
                            Simulated Preview
                        </span>
                        {profile && (
                            <div className="user-info">
                                <User size={16} />
                                <span>{profile.fullName || 'Student'}</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Quick Stats */}
                <motion.div
                    className="quick-stats"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    <div className="stat-card">
                        <div className="stat-icon"><Target size={18} /></div>
                        <div className="stat-content">
                            <span className="stat-value">5</span>
                            <span className="stat-label">Milestones</span>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon"><Zap size={18} /></div>
                        <div className="stat-content">
                            <span className="stat-value">12</span>
                            <span className="stat-label">Skills to Gain</span>
                        </div>
                    </div>
                    <div className="stat-card highlight">
                        <div className="stat-icon"><TrendingUp size={18} /></div>
                        <div className="stat-content">
                            <span className="stat-value">+35%</span>
                            <span className="stat-label">Salary Potential</span>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon"><Clock size={18} /></div>
                        <div className="stat-content">
                            <span className="stat-value">22 wks</span>
                            <span className="stat-label">Est. Duration</span>
                        </div>
                    </div>
                </motion.div>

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
                                <span>{mockRoadmap.destination}</span>
                            </div>
                        </div>

                        {/* Progress Overview */}
                        <div className="progress-overview">
                            <div className="progress-label">
                                <span>Journey Progress</span>
                                <span>{mockRoadmap.progress}%</span>
                            </div>
                            <div className="progress-bar">
                                <div
                                    className="progress-bar-fill"
                                    style={{ width: `${mockRoadmap.progress}%` }}
                                ></div>
                            </div>
                        </div>

                        {/* Adaptive Message */}
                        <div className="adaptive-message">
                            <RefreshCw size={16} />
                            <span>This roadmap adapts as your profile and market conditions change.</span>
                        </div>

                        {/* Roadmap Steps */}
                        <div className="roadmap-steps">
                            {mockRoadmap.steps.map((step, index) => (
                                <motion.div
                                    key={step.id}
                                    className={`roadmap-step ${step.status} ${expandedStep === step.id ? 'expanded' : ''}`}
                                    onClick={() => setExpandedStep(expandedStep === step.id ? null : step.id)}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <div className="step-header">
                                        <div className="step-indicator">
                                            <div className={`step-number ${step.status}`}>
                                                {getStatusIcon(step.status)}
                                            </div>
                                            {index < mockRoadmap.steps.length - 1 && (
                                                <div className={`step-connector ${step.status === 'completed' ? 'completed' : ''}`}></div>
                                            )}
                                        </div>
                                        <div className="step-info">
                                            <h4>{step.title}</h4>
                                            <div className="step-meta">
                                                <span className={`status-badge ${step.status}`}>
                                                    {step.status === 'current' ? 'In Progress' : step.status === 'completed' ? 'Completed' : 'Upcoming'}
                                                </span>
                                                <span className="duration"><Clock size={12} /> {step.duration}</span>
                                            </div>
                                        </div>
                                        <ChevronRight size={18} className="expand-icon" />
                                    </div>

                                    <AnimatePresence>
                                        {expandedStep === step.id && (
                                            <motion.div
                                                className="step-details"
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                exit={{ opacity: 0, height: 0 }}
                                                transition={{ duration: 0.3 }}
                                            >
                                                <div className="actions-list">
                                                    <h5>Action Items</h5>
                                                    <ul>
                                                        {step.actions.map((action, i) => (
                                                            <li key={i}>
                                                                <span className="action-bullet"></span>
                                                                {action}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                                <div className="skills-list">
                                                    <h5>Skills to Gain</h5>
                                                    <div className="skills-tags">
                                                        {step.skills.map((skill, i) => (
                                                            <span key={i} className="tag">{skill}</span>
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
                                <span className="simulated-badge">Preview</span>
                            </div>

                            <p className="panel-description">
                                Explore how changes affect your roadmap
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

                            {activeScenario && (
                                <motion.div
                                    className="scenario-result"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                >
                                    <AlertTriangle size={16} />
                                    <span>
                                        {activeScenario === 'skill-delay'
                                            ? 'Timeline extends by 2 weeks. Consider parallel learning paths.'
                                            : 'AI skills become priority. Adding ML fundamentals to your path.'}
                                    </span>
                                </motion.div>
                            )}
                        </motion.div>

                        {/* Market Intelligence */}
                        <motion.div
                            className="panel-card glass-card"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                        >
                            <div className="panel-header">
                                <div className="panel-title">
                                    <TrendingUp size={20} />
                                    <h3>Market Intelligence</h3>
                                </div>
                                <span className="simulated-badge">Live</span>
                            </div>

                            <div className="trends-list">
                                {marketTrends.map((trend, index) => (
                                    <div key={index} className="trend-item">
                                        <span className="trend-skill">{trend.skill}</span>
                                        <div className="trend-info">
                                            <span className={`trend-badge ${trend.trend.toLowerCase()}`}>
                                                {trend.trend}
                                            </span>
                                            <span className="trend-growth">{trend.growth}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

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
                                    <h3>Micro-Pivot</h3>
                                </div>
                            </div>

                            <p className="panel-description">
                                Hit a roadblock? Need to change direction? ORBIT AI will recalculate.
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
                                    <span>Re-routing initiated! New path calculating...</span>
                                </motion.div>
                            )}
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DashboardPage;
