import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Orbit, Network, GitBranch, RefreshCw, ArrowRight,
    Map, Sparkles, Target, GraduationCap, FlaskConical, Cpu, BookOpen
} from 'lucide-react';
import './LandingPage.css';

const features = [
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
                                Optimized Routing for Building Individual Talent
                            </p>
                        </div>

                        <h2 className="tagline">
                            Navigate Your Career
                            <br />
                            <span className="highlight-orange">Like a GPS, Not a Guess</span>
                        </h2>

                        <p className="hero-description">
                            ORBIT AI treats career planning as a navigation problem. We map the
                            route from your education and skills to your dream career—with
                            real-time adaptation when obstacles arise.
                        </p>

                        <div className="hero-actions">
                            <Link to="/signup" className="btn btn-primary btn-lg">
                                Get Started
                                <ArrowRight size={20} />
                            </Link>
                            <Link to="/limited-access" className="btn btn-secondary btn-lg">
                                <Map size={20} />
                                Explore Career Map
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
                                <span>Your Goal</span>
                            </div>
                            <div className="orbit-ring ring-1">
                                <div className="orbit-node node-1">Education</div>
                                <div className="orbit-node node-2">Skills</div>
                            </div>
                            <div className="orbit-ring ring-2">
                                <div className="orbit-node node-3">Routes</div>
                                <div className="orbit-node node-4">Careers</div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* User Types */}
            <section className="user-types-section">
                <div className="container">
                    <div className="section-intro">
                        <span className="section-tag">For Every Student</span>
                        <p>Education-centric career navigation, not corporate HR</p>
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
                                <h4>{type.title}</h4>
                                <p>{type.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Core Intelligence</span>
                        <h2>How ORBIT AI Navigates Your Future</h2>
                        <p>Three engines working together—understanding, simulation, and adaptation</p>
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
                                    <span className="feature-tag">{feature.tag}</span>
                                </div>
                                <h3>{feature.title}</h3>
                                <p>{feature.description}</p>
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
                                <span>Start</span>
                                <small>Your Education & Skills</small>
                            </div>
                            <div className="concept-path">
                                <div className="path-arrow"></div>
                                <span className="path-label">Route (Roadmap)</span>
                            </div>
                            <div className="concept-node obstacle">
                                <span>Obstacle</span>
                                <small>Setbacks & Gaps</small>
                            </div>
                            <div className="concept-reroute">
                                <RefreshCw size={16} />
                                <span>Re-route</span>
                            </div>
                            <div className="concept-path">
                                <div className="path-arrow"></div>
                            </div>
                            <div className="concept-node goal">
                                <span>Goal</span>
                                <small>Career Destination</small>
                            </div>
                        </div>
                        <div className="concept-text">
                            <h3>Career as Navigation</h3>
                            <p>
                                Just like GPS recalculates when you miss a turn, ORBIT AI finds
                                alternative routes when you face academic setbacks or skill gaps.
                                Every obstacle becomes a detour, not a dead end.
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
                            <h2>Ready to Chart Your Course?</h2>
                            <p>Start your intelligent career navigation journey today</p>
                        </div>
                        <div className="cta-actions">
                            <Link to="/signup" className="btn btn-primary btn-lg">
                                Get Started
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
                        <span className="simulated-badge">Hackathon Prototype</span>
                        ORBIT AI is a concept demonstration. All data is simulated for preview purposes.
                    </p>
                </div>
            </footer>
        </div>
    );
}

export default LandingPage;
