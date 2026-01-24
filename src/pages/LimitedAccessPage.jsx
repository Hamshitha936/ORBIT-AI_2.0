import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Lock, TrendingUp, Rocket, Building, GraduationCap, Map,
    ArrowRight, Sparkles, Eye, EyeOff
} from 'lucide-react';
import TranslatedText from '../components/TranslatedText';
import './LimitedAccessPage.css';

// Mock General Trends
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

function LimitedAccessPage() {
    return (
        <div className="limited-page">
            <div className="container">
                {/* Header */}
                <div className="page-header">
                    <span className="simulated-badge">
                        <Eye size={12} />
                        <TranslatedText>Preview Mode</TranslatedText>
                    </span>
                    <h1><TranslatedText>Career Intelligence Preview</TranslatedText></h1>
                    <p><TranslatedText>Explore general market trends. Complete your profile to unlock personalized navigation.</TranslatedText></p>
                </div>

                {/* General Trends */}
                <section className="trends-section">
                    <div className="section-header">
                        <h2>
                            <TrendingUp size={24} />
                            <TranslatedText>Booming Career Domains</TranslatedText>
                        </h2>
                        <span className="public-badge"><TranslatedText>Public Data</TranslatedText></span>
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
                            <TranslatedText>Higher Studies Overview</TranslatedText>
                        </h2>
                        <span className="public-badge"><TranslatedText>General Info</TranslatedText></span>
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

                {/* Locked Section */}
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
                            <div className="blur-lines">
                                <div className="blur-line"></div>
                                <div className="blur-line short"></div>
                                <div className="blur-line"></div>
                            </div>
                        </div>

                        <div className="locked-overlay">
                            <div className="lock-icon">
                                <Lock size={32} />
                            </div>
                            <h3><TranslatedText>Personalized Roadmap Locked</TranslatedText></h3>
                            <p><TranslatedText>Complete your profile to unlock adaptive career navigation tailored just for you.</TranslatedText></p>
                            <Link to="/signup" className="btn btn-primary btn-lg">
                                <TranslatedText>Complete Your Profile</TranslatedText>
                                <ArrowRight size={20} />
                            </Link>
                        </div>
                    </div>

                    <div className="locked-features">
                        <h4><TranslatedText>What you'll unlock:</TranslatedText></h4>
                        <ul>
                            <li>
                                <Map size={16} />
                                <span><TranslatedText>Personalized 5-step career roadmap</TranslatedText></span>
                            </li>
                            <li>
                                <Sparkles size={16} />
                                <span><TranslatedText>AI-powered skill gap analysis</TranslatedText></span>
                            </li>
                            <li>
                                <TrendingUp size={16} />
                                <span><TranslatedText>Real-time market adaptation</TranslatedText></span>
                            </li>
                            <li>
                                <Rocket size={16} />
                                <span><TranslatedText>What-if career simulation</TranslatedText></span>
                            </li>
                        </ul>
                    </div>
                </motion.section>

                {/* CTA */}
                <div className="page-cta">
                    <p><TranslatedText>Ready to navigate your future with intelligence?</TranslatedText></p>
                    <Link to="/signup" className="btn btn-primary btn-lg">
                        <TranslatedText>Get Started Free</TranslatedText>
                        <ArrowRight size={20} />
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default LimitedAccessPage;
