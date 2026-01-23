import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Lock, TrendingUp, Rocket, Building, GraduationCap, Map,
    ArrowRight, Sparkles, Eye, AlertCircle, User
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import './GeneralDashboard.css';

// General market trends (public data)
const generalTrends = [
    {
        title: 'AI & Machine Learning',
        status: 'Booming',
        description: 'Highest growth sector globally',
        icon: <Sparkles size={20} />
    },
    {
        title: 'Cloud Computing',
        status: 'High Demand',
        description: 'Enterprise adoption accelerating',
        icon: <Rocket size={20} />
    },
    {
        title: 'Cybersecurity',
        status: 'Critical',
        description: 'Talent shortage worldwide',
        icon: <Lock size={20} />
    },
    {
        title: 'Data Science',
        status: 'Growing',
        description: 'Cross-industry applications',
        icon: <TrendingUp size={20} />
    }
];

const higherStudiesOptions = [
    { name: 'MS in Computer Science', location: 'USA/Canada', roi: 'High' },
    { name: 'MBA in Tech Management', location: 'Global', roi: 'High' },
    { name: 'M.Tech in AI/ML', location: 'India', roi: 'Medium' },
    { name: 'PG Diploma in Data Science', location: 'Online', roi: 'Medium' }
];

function GeneralDashboard() {
    const { user, profileCompleted } = useAuth();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="general-dashboard">
            <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
            <div className={`dashboard-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>
                <div className="container">
                    {/* Profile Incomplete Banner - only show if profile not completed */}
                    {!profileCompleted && (
                        <motion.div
                            className="profile-banner"
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <div className="banner-content">
                                <AlertCircle size={24} />
                                <div>
                                    <h3>Complete Your Profile</h3>
                                    <p>Unlock personalized career navigation by completing your academic profile.</p>
                                </div>
                            </div>
                            <Link to="/academic-profile" className="btn btn-primary">
                                Complete Profile
                                <ArrowRight size={18} />
                            </Link>
                        </motion.div>
                    )}

                    {/* Header */}
                    <div className="page-header">
                        <div className="welcome-section">
                            <User size={24} />
                            <div>
                                <h1>Welcome{user?.full_name ? `, ${user.full_name}` : ''}!</h1>
                                <p>{profileCompleted
                                    ? 'Your personalized career navigation is active.'
                                    : 'Explore general career trends while you complete your profile.'}</p>
                            </div>
                        </div>
                        {!profileCompleted && (
                            <span className="simulated-badge">
                                <Eye size={12} />
                                Limited Access
                            </span>
                        )}
                        {profileCompleted && (
                            <span className="full-access-badge">
                                <Sparkles size={12} />
                                Full Access
                            </span>
                        )}
                    </div>

                    {/* General Trends */}
                    <section className="trends-section">
                        <div className="section-header">
                            <h2>
                                <TrendingUp size={24} />
                                Booming Career Domains
                            </h2>
                            <span className="public-badge">Public Data</span>
                        </div>

                        <div className="trends-grid">
                            {generalTrends.map((trend, index) => (
                                <motion.div
                                    key={trend.title}
                                    className="trend-card glass-card"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <div className="trend-icon">{trend.icon}</div>
                                    <div className="trend-content">
                                        <h3>{trend.title}</h3>
                                        <span className={`status-badge ${trend.status.toLowerCase().replace(' ', '-')}`}>
                                            {trend.status}
                                        </span>
                                        <p>{trend.description}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </section>

                    {/* Higher Studies Overview */}
                    <section className="studies-section">
                        <div className="section-header">
                            <h2>
                                <GraduationCap size={24} />
                                Higher Studies Overview
                            </h2>
                            <span className="public-badge">General Info</span>
                        </div>

                        <div className="studies-grid">
                            {higherStudiesOptions.map((option, index) => (
                                <motion.div
                                    key={option.name}
                                    className="study-card glass-card"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 + index * 0.1 }}
                                >
                                    <h4>{option.name}</h4>
                                    <div className="study-meta">
                                        <span className="location">{option.location}</span>
                                        <span className={`roi roi-${option.roi.toLowerCase()}`}>ROI: {option.roi}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </section>

                    {/* Locked Features - only show if profile not completed */}
                    {!profileCompleted && (
                        <motion.section
                            className="locked-section glass-card"
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.5 }}
                        >
                            <div className="locked-content">
                                <div className="blurred-preview">
                                    <div className="blur-card"></div>
                                    <div className="blur-card"></div>
                                    <div className="blur-card large"></div>
                                </div>

                                <div className="locked-overlay">
                                    <div className="lock-icon">
                                        <Lock size={32} />
                                    </div>
                                    <h3>Personalized Roadmap Locked</h3>
                                    <p>Complete your academic profile to unlock AI-powered career navigation.</p>
                                    <Link to="/academic-profile" className="btn btn-primary btn-lg">
                                        Complete Profile
                                        <ArrowRight size={20} />
                                    </Link>
                                </div>
                            </div>

                            <div className="locked-features">
                                <h4>What you'll unlock:</h4>
                                <ul>
                                    <li>
                                        <Map size={16} />
                                        <span>Personalized 5-step career roadmap</span>
                                    </li>
                                    <li>
                                        <Sparkles size={16} />
                                        <span>AI-powered skill gap analysis</span>
                                    </li>
                                    <li>
                                        <TrendingUp size={16} />
                                        <span>Real-time market adaptation</span>
                                    </li>
                                    <li>
                                        <Rocket size={16} />
                                        <span>What-if career simulation</span>
                                    </li>
                                </ul>
                            </div>
                        </motion.section>
                    )}
                </div>
            </div>
        </div>
    );
}

export default GeneralDashboard;
