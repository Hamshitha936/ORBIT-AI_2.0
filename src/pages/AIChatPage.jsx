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
    
    // Modal form state
    const [formData, setFormData] = useState({
        areaOfInterest: user?.area_of_interest ? user.area_of_interest.join(', ') : '',
        skillLevel: 'intermediate',
        goalConcern: '',
        hoursPerWeek: 10,
        deadlineWeeks: 12
    });

    // Build base profile object
    const baseProfile = {
        name: user?.full_name || 'Student',
        skills: user?.skills || [],
        cgpa: user?.cgpa || '8.0',
        area_of_interest: user?.area_of_interest || ['technology'],
        passing_out_year: parseInt(user?.passing_out_year) || new Date().getFullYear() + 2
    };

    // Handle direct start
    const handleStartAnalysis = (e) => {
        if (e) e.preventDefault();
        setChatStarted(true);
    };

    // Prepare final profile for backend by merging base profile and form data
    const finalProfile = {
        ...baseProfile,
        area_of_interest: formData.areaOfInterest.split(',').map(s => s.trim()).filter(Boolean),
        current_skill_level: formData.skillLevel,
        goal: formData.goalConcern,
        hours_per_week: parseInt(formData.hoursPerWeek) || 10,
        deadline_weeks: parseInt(formData.deadlineWeeks) || 12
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

                    {/* Initial State / Start Form */}
                    {!chatStarted && (
                        <form
                            className="glass-card"
                            style={{ padding: '3rem', textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}
                            onSubmit={handleStartAnalysis}
                        >
                            <Brain size={48} style={{ color: 'var(--primary)', marginBottom: '1rem', marginLeft: 'auto', marginRight: 'auto' }} />
                            <h2>Ready for your Career Analysis?</h2>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                                Our multi-agent AI system will analyze your profile, generate potential career futures, simulate disruptions, and build an optimal roadmap.
                            </p>

                            <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                                <div className="form-group">
                                    <label className="form-label" htmlFor="areaOfInterest">Area of Interest</label>
                                    <input
                                        id="areaOfInterest"
                                        className="form-input"
                                        type="text"
                                        placeholder="e.g. Machine Learning, Digital Marketing"
                                        value={formData.areaOfInterest}
                                        onChange={(e) => setFormData(prev => ({ ...prev, areaOfInterest: e.target.value }))}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label" htmlFor="goalConcern">Goal or concern (optional)</label>
                                    <input
                                        id="goalConcern"
                                        className="form-input"
                                        type="text"
                                        placeholder="e.g. I want a high-growth role"
                                        value={formData.goalConcern}
                                        onChange={(e) => setFormData(prev => ({ ...prev, goalConcern: e.target.value }))}
                                    />
                                </div>
                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <div className="form-group" style={{ flex: 1 }}>
                                        <label className="form-label" htmlFor="hoursPerWeek">Hours per week</label>
                                        <input
                                            id="hoursPerWeek"
                                            className="form-input"
                                            type="number"
                                            min="1"
                                            max="80"
                                            value={formData.hoursPerWeek}
                                            onChange={(e) => setFormData(prev => ({ ...prev, hoursPerWeek: e.target.value }))}
                                            required
                                        />
                                    </div>
                                    <div className="form-group" style={{ flex: 1 }}>
                                        <label className="form-label" htmlFor="deadlineWeeks">Deadline (weeks)</label>
                                        <input
                                            id="deadlineWeeks"
                                            className="form-input"
                                            type="number"
                                            min="1"
                                            max="104"
                                            value={formData.deadlineWeeks}
                                            onChange={(e) => setFormData(prev => ({ ...prev, deadlineWeeks: e.target.value }))}
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            <button type="submit" className="btn btn-primary btn-lg">
                                Start Analysis
                                <ArrowRight size={20} />
                            </button>
                        </form>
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


                </div>
            </div>
        </div>
    );
}

export default AIChatPage;
