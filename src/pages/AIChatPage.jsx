import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import AgentConversation from '../components/AgentConversation';
import './AIChatPage.css';

function AIChatPage() {
    const { user, profileCompleted } = useAuth();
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

                    {/* Agent Conversation Component - pass user profile */}
                    <motion.div
                        className="chat-container glass-card"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        <AgentConversation profile={userProfile} />
                    </motion.div>
                </div>
            </div>
        </div>
    );
}

export default AIChatPage;
