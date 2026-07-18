import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageSquare, Lock, ArrowRight, Brain, GitBranch, Map, RefreshCw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import AgentConversation from '../components/AgentConversation';
import './AIChatPage.css';

function AIChatPage() {
    const { user, profileCompleted, isLoading } = useAuth();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    
    // Flow state
    const [chatStarted, setChatStarted] = useState(false);
    const [showModal, setShowModal] = useState(false);
    
    // Modal form state
    const [formData, setFormData] = useState({
        areaOfInterest: user?.area_of_interest ? user.area_of_interest.join(', ') : '',
        skillLevel: 'intermediate',
        goalConcern: ''
    });

    // Build base profile object
    const baseProfile = {
        name: user?.full_name || 'Student',
        skills: user?.skills || [],
        cgpa: user?.cgpa || '8.0',
        area_of_interest: user?.area_of_interest || ['technology'],
        passing_out_year: parseInt(user?.passing_out_year) || new Date().getFullYear() + 2
    };

    // Handle modal submit
    const handleStartAnalysis = (e) => {
        e.preventDefault();
        setShowModal(false);
        setChatStarted(true);
    };

    // Prepare final profile for backend by merging base profile and form data
    const finalProfile = {
        ...baseProfile,
        area_of_interest: formData.areaOfInterest.split(',').map(s => s.trim()).filter(Boolean),
        current_skill_level: formData.skillLevel,
        goal_concern: formData.goalConcern
    };

    // Handle when AI analysis completes
    const handleAnalysisComplete = (analysisResult) => {
        // Redirect to AI Career Result page with state
        setTimeout(() => {
            navigate('/ai-result', { state: { analysisResult } });
        }, 500);
    };

    // Loading state
    if (isLoading) {
        return (
            <div className="ai-chat-page">
                <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
                <div className="page-content sidebar-collapsed">
                    <div className="loading-container">
                        <RefreshCw className="spinning" size={32} />
                        <p>Loading...</p>
                    </div>
                </div>
            </div>
        );
    }

    // Locked state if profile not completed
    if (!profileCompleted) {
        return (
            <div className="ai-chat-page">
                <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
                <div className={`page-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>
                    <div className="container">
                        <motion.div
                            className="locked-view glass-card"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <div className="locked-icon">
                                <Lock size={48} />
                            </div>
                            <h1>AI Career Chat Locked</h1>
                            <p>Complete your academic profile to unlock personalized AI career guidance.</p>

                            <div className="locked-features">
                                <div className="feature">
                                    <Brain size={24} />
                                    <span>Multi-Agent AI Analysis</span>
                                </div>
                                <div className="feature">
                                    <Map size={24} />
                                    <span>Personalized Roadmap</span>
                                </div>
                                <div className="feature">
                                    <GitBranch size={24} />
                                    <span>What-If Simulations</span>
                                </div>
                            </div>

                            <Link to="/academic-profile" className="btn btn-primary btn-lg">
                                Complete Profile
                                <ArrowRight size={20} />
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="ai-chat-page">
            <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
            <div className={`page-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>
                <div className="container">
                    {/* Header */}
                    <motion.div
                        className="page-header"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <MessageSquare size={32} />
                        <div>
                            <h1>AI Career Chat</h1>
                            <p>Get personalized career guidance from ORBIT AI</p>
                        </div>
                    </motion.div>

                    {/* Initial State / Start Button */}
                    {!chatStarted && (
                        <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
                            <Brain size={48} style={{ color: 'var(--primary)', marginBottom: '1rem', marginLeft: 'auto', marginRight: 'auto' }} />
                            <h2>Ready for your Career Analysis?</h2>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                                Our multi-agent AI system will analyze your profile, generate potential career futures, simulate disruptions, and build an optimal roadmap.
                            </p>
                            <button className="btn btn-primary btn-lg" onClick={() => setShowModal(true)}>
                                Configure & Start Analysis
                                <ArrowRight size={20} />
                            </button>
                        </div>
                    )}

                    {/* Agent Conversation Component */}
                    {chatStarted && (
                        <motion.div
                            className="chat-container glass-card"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                        >
                            <AgentConversation
                                profile={finalProfile}
                                onComplete={handleAnalysisComplete}
                            />
                        </motion.div>
                    )}

                    {/* Configuration Modal */}
                    {showModal && (
                        <div className="modal-overlay">
                            <motion.div 
                                className="modal-content"
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                            >
                                <h2>Analysis Configuration</h2>
                                <form onSubmit={handleStartAnalysis}>
                                    <div className="form-group">
                                        <label>Area of Interest</label>
                                        <input 
                                            type="text" 
                                            value={formData.areaOfInterest}
                                            onChange={(e) => setFormData({...formData, areaOfInterest: e.target.value})}
                                            placeholder="e.g. Machine Learning, Product Management"
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Current Skill Level</label>
                                        <select 
                                            value={formData.skillLevel}
                                            onChange={(e) => setFormData({...formData, skillLevel: e.target.value})}
                                        >
                                            <option value="beginner">Beginner</option>
                                            <option value="intermediate">Intermediate</option>
                                            <option value="advanced">Advanced</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label>Specific Goal or Concern (Optional)</label>
                                        <textarea 
                                            value={formData.goalConcern}
                                            onChange={(e) => setFormData({...formData, goalConcern: e.target.value})}
                                            placeholder="e.g. I want to transition in 6 months, or I'm worried about AI taking this job"
                                            rows={3}
                                        />
                                    </div>
                                    <div className="modal-actions">
                                        <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                                            Cancel
                                        </button>
                                        <button type="submit" className="btn btn-primary">
                                            Start Agent Simulation
                                        </button>
                                    </div>
                                </form>
                            </motion.div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default AIChatPage;
