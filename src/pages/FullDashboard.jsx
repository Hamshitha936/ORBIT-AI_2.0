import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    Map, Target, TrendingUp, Rocket, GitBranch, RefreshCw,
    CheckCircle, Circle, Clock, AlertTriangle, Sparkles, Trophy
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './FullDashboard.css';

// Mock personalized roadmap data
const mockRoadmap = {
    destination: 'Full Stack Developer',
    progress: 65,
    steps: [
        {
            number: 1,
            title: 'Foundation Building',
            status: 'completed',
            duration: '3 months',
            actions: ['Complete HTML/CSS', 'JavaScript Fundamentals', 'Git Version Control']
        },
        {
            number: 2,
            title: 'Frontend Mastery',
            status: 'completed',
            duration: '4 months',
            actions: ['React.js Deep Dive', 'State Management', 'Responsive Design']
        },
        {
            number: 3,
            title: 'Backend Development',
            status: 'in-progress',
            duration: '4 months',
            actions: ['Node.js/Express', 'Database Design', 'API Development']
        },
        {
            number: 4,
            title: 'DevOps & Deployment',
            status: 'upcoming',
            duration: '2 months',
            actions: ['Docker Basics', 'CI/CD Pipelines', 'Cloud Deployment']
        },
        {
            number: 5,
            title: 'Portfolio & Job Search',
            status: 'upcoming',
            duration: '2 months',
            actions: ['Build Portfolio Projects', 'Resume Optimization', 'Interview Prep']
        }
    ]
};

const whatIfScenarios = [
    { title: 'Switch to AI/ML', impact: '+15% salary potential', risk: 'Medium' },
    { title: 'Add Cloud Certification', impact: '+20% job opportunities', risk: 'Low' },
    { title: 'Target FAANG', impact: '+40% salary', risk: 'High' }
];

function FullDashboard() {
    const { user } = useAuth();
    const [selectedStep, setSelectedStep] = useState(3);

    return (
        <div className="full-dashboard">
            <div className="container">
                {/* Header */}
                <div className="dashboard-header">
                    <div className="header-content">
                        <h1>
                            <Trophy size={28} />
                            Your Career Roadmap
                        </h1>
                        <p>Hello, {user?.full_name || 'Student'}! Your personalized navigation is active.</p>
                    </div>
                    <div className="progress-ring">
                        <div className="ring-inner">
                            <span className="progress-value">{mockRoadmap.progress}%</span>
                            <span className="progress-label">Complete</span>
                        </div>
                    </div>
                </div>

                {/* Destination Card */}
                <motion.div
                    className="destination-card glass-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="destination-info">
                        <Target size={32} />
                        <div>
                            <span className="label">Destination</span>
                            <h2>{mockRoadmap.destination}</h2>
                        </div>
                    </div>
                    <div className="destination-stats">
                        <div className="stat">
                            <span className="stat-value">5</span>
                            <span className="stat-label">Milestones</span>
                        </div>
                        <div className="stat">
                            <span className="stat-value">15</span>
                            <span className="stat-label">Months</span>
                        </div>
                        <div className="stat">
                            <span className="stat-value">2</span>
                            <span className="stat-label">Completed</span>
                        </div>
                    </div>
                </motion.div>

                {/* Roadmap Steps */}
                <section className="roadmap-section">
                    <div className="section-header">
                        <h2>
                            <Map size={24} />
                            Navigation Steps
                        </h2>
                    </div>

                    <div className="roadmap-steps">
                        {mockRoadmap.steps.map((step, index) => (
                            <motion.div
                                key={step.number}
                                className={`step-card glass-card ${step.status} ${selectedStep === step.number ? 'selected' : ''}`}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                onClick={() => setSelectedStep(step.number)}
                            >
                                <div className="step-indicator">
                                    {step.status === 'completed' && <CheckCircle size={24} />}
                                    {step.status === 'in-progress' && <Clock size={24} />}
                                    {step.status === 'upcoming' && <Circle size={24} />}
                                </div>
                                <div className="step-content">
                                    <div className="step-header">
                                        <span className="step-number">Step {step.number}</span>
                                        <span className={`step-status ${step.status}`}>{step.status.replace('-', ' ')}</span>
                                    </div>
                                    <h3>{step.title}</h3>
                                    <span className="step-duration">{step.duration}</span>
                                    {selectedStep === step.number && (
                                        <motion.ul
                                            className="step-actions"
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                        >
                                            {step.actions.map((action, i) => (
                                                <li key={i}>{action}</li>
                                            ))}
                                        </motion.ul>
                                    )}
                                </div>
                                {step.status === 'in-progress' && (
                                    <button className="reroute-btn">
                                        <RefreshCw size={16} />
                                        Re-route
                                    </button>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* What-If Simulation */}
                <section className="whatif-section">
                    <div className="section-header">
                        <h2>
                            <GitBranch size={24} />
                            What-If Simulation
                        </h2>
                        <span className="feature-badge">AI-Powered</span>
                    </div>

                    <div className="whatif-grid">
                        {whatIfScenarios.map((scenario, index) => (
                            <motion.div
                                key={scenario.title}
                                className="whatif-card glass-card"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 + index * 0.1 }}
                            >
                                <h4>{scenario.title}</h4>
                                <div className="whatif-impact">
                                    <TrendingUp size={16} />
                                    {scenario.impact}
                                </div>
                                <div className={`whatif-risk risk-${scenario.risk.toLowerCase()}`}>
                                    Risk: {scenario.risk}
                                </div>
                                <button className="btn btn-outline btn-sm">Explore</button>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* AI Insights */}
                <motion.div
                    className="insights-card glass-card"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    <div className="insights-header">
                        <Sparkles size={24} />
                        <h3>AI Insight</h3>
                    </div>
                    <p>
                        Based on current market trends and your progress, consider adding <strong>TypeScript</strong> to your
                        skillset during the Backend Development phase. Companies in your target sector show a 32% higher
                        preference for TypeScript-proficient developers.
                    </p>
                </motion.div>
            </div>
        </div>
    );
}

export default FullDashboard;
