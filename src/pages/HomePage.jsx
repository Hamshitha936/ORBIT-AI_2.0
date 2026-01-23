import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Compass, Target, Map, Zap, TrendingUp, Users, ArrowRight, Star, CheckCircle } from 'lucide-react';
import './HomePage.css';

const features = [
    {
        icon: <Target size={28} />,
        title: 'Smart Goal Setting',
        description: 'Define your dream career and we\'ll map the optimal path to get there.'
    },
    {
        icon: <Map size={28} />,
        title: '5-Step Roadmap',
        description: 'Get a clear, actionable roadmap with milestones and timelines.'
    },
    {
        icon: <TrendingUp size={28} />,
        title: 'Market Intelligence',
        description: 'Powered by real-time job market trends and skill demand data.'
    },
    {
        icon: <Zap size={28} />,
        title: 'Dynamic Re-routing',
        description: 'Stuck on a milestone? We\'ll find alternative paths to keep you moving.'
    }
];

const stats = [
    { value: '10K+', label: 'Career Paths Generated' },
    { value: '95%', label: 'Success Rate' },
    { value: '150+', label: 'Career Destinations' },
    { value: '500+', label: 'Skills Tracked' }
];

function HomePage() {
    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="container">
                    <motion.div
                        className="hero-content"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="hero-badge">
                            <Star size={16} />
                            AI-Powered Career Navigation
                        </div>

                        <h1>
                            Your <span className="gradient-text">GPS</span> to Your
                            <br />Dream Career
                        </h1>

                        <p className="hero-description">
                            Navigate from your current skills to your dream job with personalized,
                            AI-generated roadmaps. Get step-by-step guidance, real-time market insights,
                            and adaptive re-routing when you face obstacles.
                        </p>

                        <div className="hero-actions">
                            <Link to="/profile" className="btn btn-primary btn-lg">
                                Start Your Journey
                                <ArrowRight size={20} />
                            </Link>
                            <Link to="/roadmap" className="btn btn-secondary btn-lg">
                                View Sample Roadmap
                            </Link>
                        </div>

                        <div className="hero-trust">
                            <div className="trust-avatars">
                                {[1, 2, 3, 4, 5].map(i => (
                                    <div key={i} className="avatar" style={{ '--i': i }}></div>
                                ))}
                            </div>
                            <span>Join 10,000+ students navigating their careers</span>
                        </div>
                    </motion.div>

                    <motion.div
                        className="hero-visual"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <div className="visual-card glass-card">
                            <div className="visual-header">
                                <Compass size={24} />
                                <span>Career Navigation</span>
                            </div>
                            <div className="visual-path">
                                <div className="path-node current">
                                    <span className="node-label">You Are Here</span>
                                </div>
                                <div className="path-line"></div>
                                <div className="path-node milestone">
                                    <CheckCircle size={16} />
                                    <span>Learn Node.js</span>
                                </div>
                                <div className="path-line"></div>
                                <div className="path-node milestone">
                                    <CheckCircle size={16} />
                                    <span>Build Projects</span>
                                </div>
                                <div className="path-line"></div>
                                <div className="path-node destination">
                                    <Target size={16} />
                                    <span>Backend Developer</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats-section">
                <div className="container">
                    <div className="stats-grid">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                className="stat-card glass-card"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <span className="stat-value gradient-text">{stat.value}</span>
                                <span className="stat-label">{stat.label}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <div className="section-header">
                        <h2>How It Works</h2>
                        <p>Your personalized career GPS in four powerful features</p>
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
                                <div className="feature-icon">{feature.icon}</div>
                                <h3>{feature.title}</h3>
                                <p>{feature.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <motion.div
                        className="cta-card glass-card glow"
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                    >
                        <h2>Ready to Navigate Your Future?</h2>
                        <p>Start your personalized career journey today</p>
                        <Link to="/profile" className="btn btn-primary btn-lg">
                            Get Started Free
                            <ArrowRight size={20} />
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}

export default HomePage;
