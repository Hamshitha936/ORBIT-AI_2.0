import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Orbit, Network, GitBranch, RefreshCw, ArrowRight,
    Map, Sparkles, Target, GraduationCap, FlaskConical, Cpu, BookOpen, Compass
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import TranslatedText from '../components/TranslatedText';
import './LandingPage.css';

const features = [
    {
        icon: <Compass size={32} />,
        title: 'Personalized Learning Paths',
        description: 'AI-generated, week-by-week curriculum built specifically for your goals, pace, and learning style.',
        tag: 'Core Feature'
    },
    {
        icon: <Network size={32} />,
        title: 'Career Knowledge Graph',
        description: 'Structured understanding of skills, education, and roles—see how everything connects.',
        tag: 'Intelligence'
    },
    {
        icon: <GitBranch size={32} />,
        title: 'What-If Career Simulation',
        description: 'Explore multiple possible futures safely. Test decisions before committing.',
        tag: 'Simulation'
    },
    {
        icon: <RefreshCw size={32} />,
        title: 'Micro-Pivot Re-Routing',
        description: 'Alternative paths when setbacks occur. Failure becomes a detour, not a dead end.',
        tag: 'Adaptive'
    }
];

const userTypes = [
    {
        icon: <GraduationCap size={24} />,
        title: 'School Students',
        description: 'Career discovery & exploration'
    },
    {
        icon: <FlaskConical size={24} />,
        title: 'Arts & Science',
        description: 'Skill-based career pathways'
    },
    {
        icon: <Cpu size={24} />,
        title: 'Engineering',
        description: 'Specialization & optimization'
    }
];

function LandingPage() {
    const { isAuthenticated } = useAuth();
    
    return (
        <div className="landing-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="container">
                    <motion.div
                        className="hero-content"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        {/* Logo & Brand */}
                        <div className="brand-header">
                            <div className="logo-container">
                                <img
                                    src="/orbit-logo.png"
                                    alt="ORBIT AI Logo"
                                    className="hero-logo"
                                />
                            </div>
                            <h1 className="brand-name">ORBIT <span className="gradient-text">AI</span></h1>
                            <p className="brand-full-name">
                                <BookOpen size={16} />
                                <TranslatedText>Optimized Routing for Building Individual Talent</TranslatedText>
                            </p>
                        </div>

                        <h2 className="tagline">
                            <TranslatedText>Navigate Your Learning</TranslatedText>
                            <br />
                            <span className="highlight-orange"><TranslatedText>Like a GPS</TranslatedText></span>
                        </h2>

                        <p className="hero-description">
                            <TranslatedText>Get an AI-powered, personalized learning roadmap built for your goals, pace, and style — and when you fall behind, we re-route automatically.</TranslatedText>
                        </p>

                        <div className="hero-actions">
                            <Link to={isAuthenticated ? "/learning-path/new" : "/signup"} className="btn btn-primary btn-lg">
                                <TranslatedText>Generate Your Learning Path</TranslatedText>
                                <ArrowRight size={20} />
                            </Link>
                            <Link to="/limited-access" className="btn btn-secondary btn-lg">
                                <Map size={20} />
                                <TranslatedText>Explore Career Map</TranslatedText>
                            </Link>
                        </div>
                    </motion.div>

                    <motion.div
                        className="hero-visual"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <div className="orbit-visualization">
                            <div className="orbit-center">
                                <Target size={28} />
                                <span><TranslatedText>Your Goal</TranslatedText></span>
                            </div>
                            <div className="orbit-ring ring-1">
                                <div className="orbit-node node-1"><TranslatedText>Education</TranslatedText></div>
                                <div className="orbit-node node-2"><TranslatedText>Skills</TranslatedText></div>
                            </div>
                            <div className="orbit-ring ring-2">
                                <div className="orbit-node node-3"><TranslatedText>Routes</TranslatedText></div>
                                <div className="orbit-node node-4"><TranslatedText>Careers</TranslatedText></div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* User Types */}
            <section className="user-types-section">
                <div className="container">
                    <div className="section-intro">
                        <span className="section-tag"><TranslatedText>For Every Student</TranslatedText></span>
                        <p><TranslatedText>Education-centric career navigation, not corporate HR</TranslatedText></p>
                    </div>
                    <div className="user-types-grid">
                        {userTypes.map((type, index) => (
                            <motion.div
                                key={type.title}
                                className="user-type-card"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <div className="user-type-icon">{type.icon}</div>
                                <h4><TranslatedText>{type.title}</TranslatedText></h4>
                                <p><TranslatedText>{type.description}</TranslatedText></p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag"><TranslatedText>Core Intelligence</TranslatedText></span>
                        <h2><TranslatedText>How ORBIT AI Navigates Your Future</TranslatedText></h2>
                        <p><TranslatedText>Three engines working together—understanding, simulation, and adaptation</TranslatedText></p>
                    </div>

                    <div className="features-grid">
                        {features.map((feature, index) => (
                            <motion.div
                                key={feature.title}
                                className="feature-card glass-card"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <div className="feature-header">
                                    <div className="feature-icon">{feature.icon}</div>
                                    <span className="feature-tag"><TranslatedText>{feature.tag}</TranslatedText></span>
                                </div>
                                <h3><TranslatedText>{feature.title}</TranslatedText></h3>
                                <p><TranslatedText>{feature.description}</TranslatedText></p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Navigation Concept */}
            <section className="concept-section">
                <div className="container">
                    <motion.div
                        className="concept-card glass-card"
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                    >
                        <div className="concept-visual">
                            <div className="concept-node start">
                                <span><TranslatedText>Start</TranslatedText></span>
                                <small><TranslatedText>Your Education & Skills</TranslatedText></small>
                            </div>
                            <div className="concept-path">
                                <div className="path-arrow"></div>
                                <span className="path-label"><TranslatedText>Route (Roadmap)</TranslatedText></span>
                            </div>
                            <div className="concept-node obstacle">
                                <span><TranslatedText>Obstacle</TranslatedText></span>
                                <small><TranslatedText>Setbacks & Gaps</TranslatedText></small>
                            </div>
                            <div className="concept-reroute">
                                <RefreshCw size={16} />
                                <span><TranslatedText>Re-route</TranslatedText></span>
                            </div>
                            <div className="concept-path">
                                <div className="path-arrow"></div>
                            </div>
                            <div className="concept-node goal">
                                <span><TranslatedText>Goal</TranslatedText></span>
                                <small><TranslatedText>Career Destination</TranslatedText></small>
                            </div>
                        </div>
                        <div className="concept-text">
                            <h3><TranslatedText>Career as Navigation</TranslatedText></h3>
                            <p>
                                <TranslatedText>Just like GPS recalculates when you miss a turn, ORBIT AI finds alternative routes when you face academic setbacks or skill gaps. Every obstacle becomes a detour, not a dead end.</TranslatedText>
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <motion.div
                        className="cta-card glass-card"
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                    >
                        <div className="cta-content">
                            <h2><TranslatedText>Ready to Chart Your Course?</TranslatedText></h2>
                            <p><TranslatedText>Start your intelligent career navigation journey today</TranslatedText></p>
                        </div>
                        <div className="cta-actions">
                            <Link to={isAuthenticated ? "/learning-path/new" : "/signup"} className="btn btn-primary btn-lg">
                                <TranslatedText>Generate Your Learning Path</TranslatedText>
                                <ArrowRight size={20} />
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Footer Note */}
            <footer className="landing-footer">
                <div className="container">
                    <p>
                        <span className="simulated-badge"><TranslatedText>Hackathon Prototype</TranslatedText></span>
                        <TranslatedText>ORBIT AI is a concept demonstration. All data is simulated for preview purposes.</TranslatedText>
                    </p>
                </div>
            </footer>
        </div>
    );
}

export default LandingPage;

