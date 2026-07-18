import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    User, Mail, GraduationCap, Sparkles, Target, ArrowRight,
    Check, School, FlaskConical, Cpu, Lock, Eye, EyeOff
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import TranslatedText from '../components/TranslatedText';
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
    const { signup, login } = useAuth();
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        educationLevel: '',
        interests: [],
        careerGoal: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleInterestToggle = (interest) => {
        setFormData(prev => ({
            ...prev,
            interests: prev.interests.includes(interest)
                ? prev.interests.filter(i => i !== interest)
                : [...prev.interests, interest]
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            // Create account with backend
            await signup(formData.email, formData.password);

            // Login to get token
            const loginResult = await login(formData.email, formData.password);

            // Store profile data for the next step
            sessionStorage.setItem('orbitProfile', JSON.stringify({
                fullName: formData.fullName,
                educationLevel: formData.educationLevel,
                interests: formData.interests,
                careerGoal: formData.careerGoal
            }));

            // Store a flag to indicate we need to go to academic profile
            sessionStorage.setItem('redirectToAcademicProfile', 'true');

            // Redirect to Academic Profile (Step 2)
            navigate('/academic-profile');
        } catch (err) {
            setError(err.message || 'Failed to create account');
        } finally {
            setIsLoading(false);
        }
    };

    const isFormValid = formData.fullName && formData.email && formData.password && formData.password.length >= 6 && formData.educationLevel;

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

                        <h2><TranslatedText>Welcome to ORBIT AI</TranslatedText></h2>
                        <p><TranslatedText>Your personalized career navigation journey begins here.</TranslatedText></p>

                        <div className="visual-features">
                            <div className="visual-feature">
                                <Check size={16} />
                                <span><TranslatedText>Personalized Roadmaps</TranslatedText></span>
                            </div>
                            <div className="visual-feature">
                                <Check size={16} />
                                <span><TranslatedText>Real-time Adaptation</TranslatedText></span>
                            </div>
                            <div className="visual-feature">
                                <Check size={16} />
                                <span><TranslatedText>Market Intelligence</TranslatedText></span>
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
                        </div>
                        <span className="step-label"><TranslatedText>Step 1 of 2: Basic Profile</TranslatedText></span>
                    </div>

                    <h3><TranslatedText>Let's Get Started</TranslatedText> ✨</h3>
                    <p className="form-subtitle"><TranslatedText>Tell us about yourself so we can personalize your career navigation</TranslatedText></p>

                    {error && (
                        <motion.div
                            className="error-message"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            {error}
                        </motion.div>
                    )}

                    <form onSubmit={handleSubmit}>
                        {/* Full Name */}
                        <div className="form-group">
                            <label className="form-label">
                                <User size={16} />
                                <TranslatedText>Full Name</TranslatedText>
                            </label>
                            <input
                                type="text"
                                className="form-input"
                                placeholder="Enter your full name"
                                value={formData.fullName}
                                onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
                                required
                                disabled={isLoading}
                            />
                        </div>

                        {/* Email */}
                        <div className="form-group">
                            <label className="form-label">
                                <Mail size={16} />
                                <TranslatedText>Email Address</TranslatedText>
                            </label>
                            <input
                                type="email"
                                className="form-input"
                                placeholder="your.email@example.com"
                                value={formData.email}
                                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                                required
                                disabled={isLoading}
                            />
                        </div>

                        {/* Password */}
                        <div className="form-group">
                            <label className="form-label">
                                <Lock size={16} />
                                <TranslatedText>Password</TranslatedText>
                                <span className="label-hint">(<TranslatedText>min 6 characters</TranslatedText>)</span>
                            </label>
                            <div className="password-input-wrapper">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    className="form-input"
                                    placeholder="Create a secure password"
                                    value={formData.password}
                                    onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                                    required
                                    minLength={6}
                                    disabled={isLoading}
                                />
                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        {/* Education Level */}
                        <div className="form-group">
                            <label className="form-label">
                                <GraduationCap size={16} />
                                <TranslatedText>Education Level</TranslatedText>
                            </label>
                            <div className="education-options">
                                {educationLevels.map((level) => (
                                    <button
                                        key={level.id}
                                        type="button"
                                        className={`education-option ${formData.educationLevel === level.id ? 'selected' : ''}`}
                                        onClick={() => setFormData(prev => ({ ...prev, educationLevel: level.id }))}
                                        disabled={isLoading}
                                    >
                                        <div className="option-icon">{level.icon}</div>
                                        <div className="option-info">
                                            <span className="option-label"><TranslatedText>{level.label}</TranslatedText></span>
                                            <span className="option-desc"><TranslatedText>{level.description}</TranslatedText></span>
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
                                <TranslatedText>Areas of Interest</TranslatedText>
                                <span className="label-hint">(<TranslatedText>Select all that apply</TranslatedText>)</span>
                            </label>
                            <div className="interests-grid">
                                {interestOptions.map((interest) => (
                                    <button
                                        key={interest}
                                        type="button"
                                        className={`interest-tag ${formData.interests.includes(interest) ? 'selected' : ''}`}
                                        onClick={() => handleInterestToggle(interest)}
                                        disabled={isLoading}
                                    >
                                        {formData.interests.includes(interest) && <Check size={14} />}
                                        <TranslatedText>{interest}</TranslatedText>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Career Goal (Optional) */}
                        <div className="form-group">
                            <label className="form-label">
                                <Target size={16} />
                                <TranslatedText>Career Goal</TranslatedText>
                                <span className="label-hint">(<TranslatedText>Optional</TranslatedText>)</span>
                            </label>
                            <input
                                type="text"
                                className="form-input"
                                placeholder="e.g., Software Engineer at Google"
                                value={formData.careerGoal}
                                onChange={(e) => setFormData(prev => ({ ...prev, careerGoal: e.target.value }))}
                                disabled={isLoading}
                            />
                        </div>

                        <div className="form-helper">
                            <p>🔒 <TranslatedText>Your data helps us create a personalized career roadmap. We never share your information.</TranslatedText></p>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary btn-lg submit-btn"
                            disabled={!isFormValid || isLoading}
                        >
                            {isLoading ? (
                                <>
                                    <span className="loading-spinner"></span>
                                    <TranslatedText>Creating Account...</TranslatedText>
                                </>
                            ) : (
                                <>
                                    <TranslatedText>Continue to Academic Profile</TranslatedText>
                                    <ArrowRight size={20} />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="form-footer">
                        <p><TranslatedText>Already have an account?</TranslatedText> <Link to="/login"><TranslatedText>Sign In</TranslatedText></Link></p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

export default SignUpPage;
