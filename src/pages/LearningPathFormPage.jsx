import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { learningPathApi } from '../services/learningPathApi';
import { useAuth } from '../context/AuthContext';
import { Loader2, AlertCircle, Compass, Target, Clock, BookOpen, Brain, Map } from 'lucide-react';
import './LearningPathFormPage.css';

function LearningPathFormPage() {
    const navigate = useNavigate();
    const { user } = useAuth();
    
    const [formData, setFormData] = useState({
        topic: '',
        current_level: 'beginner',
        learning_style: 'visual',
        hours_per_week: 10,
        goal: '',
        deadline_weeks: 4
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Pre-fill learning style if available in user profile
        if (user) {
            let style = null;
            if (user.learning_style) {
                style = user.learning_style;
            } else if (user.quiz_result?.learning_style) {
                style = user.quiz_result.learning_style;
            }
            
            if (style && ['visual', 'auditory', 'reading', 'kinesthetic'].includes(style.toLowerCase())) {
                setFormData(prev => ({ ...prev, learning_style: style.toLowerCase() }));
            }
        }
    }, [user]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'hours_per_week' || name === 'deadline_weeks' ? parseInt(value) || '' : value
        }));
    };

    const handleSubmit = async (e) => {
        e?.preventDefault();
        
        if (!formData.topic || !formData.goal || !formData.hours_per_week || !formData.deadline_weeks) {
            return;
        }

        setIsSubmitting(true);
        setError(null);

        try {
            const result = await learningPathApi.generatePath(formData);
            navigate(`/learning-path/${result.id}`);
        } catch (err) {
            let errorMsg = err.message;
            if (errorMsg.includes('SERVER_ERROR')) {
                errorMsg = "We couldn't generate your path right now. This can happen occasionally with AI generation — please try again.";
            } else if (errorMsg.includes('NETWORK_ERROR')) {
                errorMsg = "Generation failed. Please check your internet connection and try again.";
            } else {
                errorMsg = "We couldn't generate your path right now. Please try again.";
            }
            setError(errorMsg);
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isSubmitting) {
        return (
            <div className="page-content generating-state">
                <div className="container" style={{ maxWidth: '600px', textAlign: 'center' }}>
                    <motion.div 
                        className="generating-card glass-card"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div className="orbit-spinner">
                            <Compass size={48} className="spin-slow text-orange" />
                        </div>
                        <h2 className="gradient-text">Generating your personalized path...</h2>
                        <p>Our AI is designing the perfect curriculum based on your goals, level, and schedule. This usually takes about 10-20 seconds.</p>
                        
                        <div className="loading-steps">
                            <motion.div 
                                className="loading-step"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5 }}
                            >
                                <CheckCircle /> Mapping foundational concepts
                            </motion.div>
                            <motion.div 
                                className="loading-step"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 2.5 }}
                            >
                                <CheckCircle /> Structuring weekly milestones
                            </motion.div>
                            <motion.div 
                                className="loading-step"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 4.5 }}
                            >
                                <CheckCircle /> Sourcing the best resources
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        );
    }

    return (
        <div className="page-content path-form-page">
            <div className="container" style={{ maxWidth: '800px' }}>
                <motion.div
                    className="page-header"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="header-icon-wrapper orbit-animate">
                        <Map size={32} className="text-orange" />
                    </div>
                    <h1>Create Your <span className="gradient-text">Learning Path</span></h1>
                    <p>Tell us what you want to learn, and our AI will build a personalized, week-by-week roadmap tailored to your schedule and learning style.</p>
                </motion.div>

                {error && (
                    <motion.div 
                        className="form-error-banner glass-card"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                    >
                        <div className="error-content">
                            <AlertCircle size={24} className="error-icon" />
                            <div>
                                <h5>Generation Failed</h5>
                                <p>{error}</p>
                            </div>
                        </div>
                        <button className="btn btn-primary" onClick={handleSubmit}>
                            <RotateCcw size={18} /> Try Again
                        </button>
                    </motion.div>
                )}

                <motion.form 
                    className="path-form glass-card"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    <div className="form-section">
                        <div className="form-group">
                            <label className="form-label" htmlFor="topic">
                                <BookOpen size={16} /> What do you want to learn?
                            </label>
                            <input
                                id="topic"
                                name="topic"
                                type="text"
                                className="form-input"
                                placeholder="e.g. Fullstack Web Development, Machine Learning, UI/UX Design"
                                value={formData.topic}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="goal">
                                <Target size={16} /> What is your ultimate goal?
                            </label>
                            <input
                                id="goal"
                                name="goal"
                                type="text"
                                className="form-input"
                                placeholder="e.g. Get a junior developer job, Build my own app"
                                value={formData.goal}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group flex-1">
                            <label className="form-label" htmlFor="current_level">
                                <Brain size={16} /> Current Level
                            </label>
                            <select
                                id="current_level"
                                name="current_level"
                                className="form-input"
                                value={formData.current_level}
                                onChange={handleChange}
                                required
                            >
                                <option value="beginner">Beginner</option>
                                <option value="intermediate">Intermediate</option>
                                <option value="advanced">Advanced</option>
                            </select>
                        </div>
                        <div className="form-group flex-1">
                            <label className="form-label" htmlFor="learning_style">
                                <Compass size={16} /> Preferred Learning Style
                            </label>
                            <select
                                id="learning_style"
                                name="learning_style"
                                className="form-input"
                                value={formData.learning_style}
                                onChange={handleChange}
                                required
                            >
                                <option value="visual">Visual (Videos & Diagrams)</option>
                                <option value="auditory">Auditory (Lectures & Podcasts)</option>
                                <option value="reading">Reading/Writing (Articles & Docs)</option>
                                <option value="kinesthetic">Kinesthetic (Interactive & Hands-on)</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group flex-1">
                            <label className="form-label" htmlFor="hours_per_week">
                                <Clock size={16} /> Hours Available per Week
                            </label>
                            <input
                                id="hours_per_week"
                                name="hours_per_week"
                                type="number"
                                min="1"
                                max="40"
                                className="form-input"
                                value={formData.hours_per_week}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group flex-1">
                            <label className="form-label" htmlFor="deadline_weeks">
                                <Target size={16} /> Target Completion (Weeks)
                            </label>
                            <input
                                id="deadline_weeks"
                                name="deadline_weeks"
                                type="number"
                                min="1"
                                max="52"
                                className="form-input"
                                value={formData.deadline_weeks}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-actions">
                        <button 
                            type="button" 
                            className="btn btn-secondary" 
                            onClick={() => navigate('/learning-path')}
                        >
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-primary btn-lg">
                            <Compass size={20} /> Generate Path
                        </button>
                    </div>
                </motion.form>
            </div>
        </div>
    );
}

// Mini component for loading screen checkmarks
function CheckCircle() {
    return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--success)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
        </svg>
    );
}

// Extra import that we used in error state
import { RotateCcw } from 'lucide-react';

export default LearningPathFormPage;
