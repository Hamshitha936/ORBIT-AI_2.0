import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    User, Mail, GraduationCap, Sparkles, Target, ArrowRight,
    Check, School, FlaskConical, Cpu
} from 'lucide-react';
import './SignUpPage.css';

const educationLevels = [
    { id: 'school', label: 'School Student', icon: <School size={20} />, description: 'Class 9-12' },
    { id: 'arts-science', label: 'Arts & Science', icon: <FlaskConical size={20} />, description: 'UG/PG Programs' },
    { id: 'engineering', label: 'Engineering', icon: <Cpu size={20} />, description: 'B.E/B.Tech/M.Tech' }
];

const interestOptions = [
    'Technology', 'Healthcare', 'Business', 'Design',
    'Science', 'Arts', 'Law', 'Education',
    'Finance', 'Media', 'Research', 'Entrepreneurship'
];

function SignUpPage() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        educationLevel: '',
        interests: [],
        careerGoal: ''
    });

    const handleInterestToggle = (interest) => {
        setFormData(prev => ({
            ...prev,
            interests: prev.interests.includes(interest)
                ? prev.interests.filter(i => i !== interest)
                : [...prev.interests, interest]
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Store profile data
        sessionStorage.setItem('orbitProfile', JSON.stringify(formData));
        navigate('/academic-profile');
    };

    const isFormValid = formData.fullName && formData.email && formData.educationLevel;

    return (
        <div className="signup-page">
            <div className="signup-container">
                {/* Left Panel - Visual */}
                <motion.div
                    className="signup-visual"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="visual-content">
                        <div className="avatar-container">
                            <div className="avatar-ring ring-1"></div>
                            <div className="avatar-ring ring-2"></div>
                            <div className="avatar-placeholder">
                                <User size={48} />
                            </div>
                        </div>

                        <h2>Welcome to ORBIT AI</h2>
                        <p>Your personalized career navigation journey begins here.</p>

                        <div className="visual-features">
                            <div className="visual-feature">
                                <Check size={16} />
                                <span>Personalized Roadmaps</span>
                            </div>
                            <div className="visual-feature">
                                <Check size={16} />
                                <span>Real-time Adaptation</span>
                            </div>
                            <div className="visual-feature">
                                <Check size={16} />
                                <span>Market Intelligence</span>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Right Panel - Form */}
                <motion.div
                    className="signup-form-container"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    <div className="form-header">
                        <div className="step-indicator">
                            <div className="step-dot active">1</div>
                            <div className="step-line"></div>
                            <div className="step-dot">2</div>
                            <div className="step-line"></div>
                            <div className="step-dot">3</div>
                        </div>
                        <span className="step-label">Step 1 of 3: Basic Profile</span>
                    </div>

                    <h3>Let's Get Started ✨</h3>
                    <p className="form-subtitle">Tell us about yourself so we can personalize your career navigation</p>

                    <form onSubmit={handleSubmit}>
                        {/* Full Name */}
                        <div className="form-group">
                            <label className="form-label">
                                <User size={16} />
                                Full Name
                            </label>
                            <input
                                type="text"
                                className="form-input"
                                placeholder="Enter your full name"
                                value={formData.fullName}
                                onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
                                required
                            />
                        </div>

                        {/* Email */}
                        <div className="form-group">
                            <label className="form-label">
                                <Mail size={16} />
                                Email Address
                            </label>
                            <input
                                type="email"
                                className="form-input"
                                placeholder="your.email@example.com"
                                value={formData.email}
                                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                                required
                            />
                        </div>

                        {/* Education Level */}
                        <div className="form-group">
                            <label className="form-label">
                                <GraduationCap size={16} />
                                Education Level
                            </label>
                            <div className="education-options">
                                {educationLevels.map((level) => (
                                    <button
                                        key={level.id}
                                        type="button"
                                        className={`education-option ${formData.educationLevel === level.id ? 'selected' : ''}`}
                                        onClick={() => setFormData(prev => ({ ...prev, educationLevel: level.id }))}
                                    >
                                        <div className="option-icon">{level.icon}</div>
                                        <div className="option-info">
                                            <span className="option-label">{level.label}</span>
                                            <span className="option-desc">{level.description}</span>
                                        </div>
                                        {formData.educationLevel === level.id && (
                                            <div className="option-check"><Check size={16} /></div>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Interests */}
                        <div className="form-group">
                            <label className="form-label">
                                <Sparkles size={16} />
                                Areas of Interest
                                <span className="label-hint">(Select all that apply)</span>
                            </label>
                            <div className="interests-grid">
                                {interestOptions.map((interest) => (
                                    <button
                                        key={interest}
                                        type="button"
                                        className={`interest-tag ${formData.interests.includes(interest) ? 'selected' : ''}`}
                                        onClick={() => handleInterestToggle(interest)}
                                    >
                                        {formData.interests.includes(interest) && <Check size={14} />}
                                        {interest}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Career Goal (Optional) */}
                        <div className="form-group">
                            <label className="form-label">
                                <Target size={16} />
                                Career Goal
                                <span className="label-hint">(Optional)</span>
                            </label>
                            <input
                                type="text"
                                className="form-input"
                                placeholder="e.g., Software Engineer at Google"
                                value={formData.careerGoal}
                                onChange={(e) => setFormData(prev => ({ ...prev, careerGoal: e.target.value }))}
                            />
                        </div>

                        <div className="form-helper">
                            <p>🔒 Your data helps us create a personalized career roadmap. We never share your information.</p>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary btn-lg submit-btn"
                            disabled={!isFormValid}
                        >
                            Continue to Academic Profile
                            <ArrowRight size={20} />
                        </button>
                    </form>

                    <div className="form-footer">
                        <p>Already have a profile? <Link to="/dashboard">Go to Dashboard</Link></p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

export default SignUpPage;
