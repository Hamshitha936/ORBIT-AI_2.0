import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, LogIn, Sparkles, Check, Eye, EyeOff } from 'lucide-react';
import { login } from '../services/authService';
import './LoginPage.css';

function LoginPage() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const response = await login(formData.email, formData.password);

            // Navigate based on profile completion status
            if (response.profile_completed) {
                navigate('/dashboard/full');
            } else {
                navigate('/dashboard/general');
            }
        } catch (err) {
            setError(err.message || 'Invalid email or password');
        } finally {
            setIsLoading(false);
        }
    };

    const isFormValid = formData.email && formData.password;

    return (
        <div className="login-page">
            <div className="login-container">
                {/* Left Panel - Visual */}
                <motion.div
                    className="login-visual"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="visual-content">
                        <div className="orbit-logo">
                            <div className="orbit-ring ring-1"></div>
                            <div className="orbit-ring ring-2"></div>
                            <div className="orbit-center">
                                <Sparkles size={32} />
                            </div>
                        </div>

                        <h2>Welcome Back!</h2>
                        <p>Continue your career navigation journey with ORBIT AI.</p>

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
                    className="login-form-container"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    <h3>Sign In to Your Account</h3>
                    <p className="form-subtitle">Enter your credentials to access your career dashboard</p>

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
                                disabled={isLoading}
                            />
                        </div>

                        {/* Password */}
                        <div className="form-group">
                            <label className="form-label">
                                <Lock size={16} />
                                Password
                            </label>
                            <div className="password-input-wrapper">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    className="form-input"
                                    placeholder="Enter your password"
                                    value={formData.password}
                                    onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                                    required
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

                        <button
                            type="submit"
                            className="btn btn-primary btn-lg submit-btn"
                            disabled={!isFormValid || isLoading}
                        >
                            {isLoading ? (
                                <>
                                    <span className="loading-spinner"></span>
                                    Signing In...
                                </>
                            ) : (
                                <>
                                    Sign In
                                    <LogIn size={20} />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="form-footer">
                        <p>Don't have an account? <Link to="/signup">Create Account</Link></p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

export default LoginPage;
