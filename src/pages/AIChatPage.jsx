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

    // Build profile object for AI conversation
    const userProfile = {
        name: user?.full_name || 'Student',
        email: user?.email,
        degree: user?.degree,
        college: user?.college,
        graduationYear: user?.graduation_year,
        skills: user?.skills || [],
        careerGoal: user?.career_goal,
        experience: user?.experience,
        profileCompleted: profileCompleted
    };

    // Handle when AI analysis completes
    const handleAnalysisComplete = () => {
        // Redirect to AI Career Result page
        setTimeout(() => {
            navigate('/ai-result');
        }, 1500);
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

                    {/* Agent Conversation Component - pass user profile and redirect callback */}
                    <motion.div
                        className="chat-container glass-card"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        <AgentConversation
                            profile={userProfile}
                            onComplete={handleAnalysisComplete}
                        />
                    </motion.div>
                </div>
            </div>
        </div>
    );
}

export default AIChatPage;
