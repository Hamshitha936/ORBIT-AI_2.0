import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { learningPathApi } from '../services/learningPathApi';
import { Map, Plus, Target, BookOpen, Clock, Loader2, AlertCircle, ChevronRight, Compass, Trash2 } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import './LearningPathDashboard.css';

function LearningPathDashboard() {
    const { user, isLoading: authLoading } = useAuth();
    const navigate = useNavigate();

    const [paths, setPaths] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [sidebarOpen, setSidebarOpen] = useState(true);

    useEffect(() => {
        if (!authLoading) {
            if (user && user.id) {
                loadUserPaths();
            } else {
                setIsLoading(false);
                setError("Unable to identify user session. Please try logging in again.");
            }
        }
    }, [user, authLoading]);

    const loadUserPaths = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await learningPathApi.getUserPaths(user.id);
            setPaths(data || []);
        } catch (err) {
            let errorMsg = err.message;
            if (errorMsg.includes('SERVER_ERROR') || errorMsg.includes('NETWORK_ERROR')) {
                errorMsg = "Couldn't load your learning paths. Please check your connection or try again later.";
            } else if (errorMsg.includes('AUTH_ERROR')) {
                errorMsg = "Your session has expired. Please log in again.";
                // Force logout at context level if this happens
                localStorage.removeItem('orbitToken');
            } else {
                errorMsg = "An error occurred while loading your paths.";
            }
            setError(errorMsg);
        } finally {
            setIsLoading(false);
        }
    };

    const handleDeletePath = async (e, pathId) => {
        e.stopPropagation();
        if (window.confirm("Are you sure you want to delete this learning path?")) {
            try {
                await learningPathApi.deletePath(pathId);
                setPaths(paths.filter(p => p.id !== pathId));
            } catch (err) {
                console.error("Failed to delete path:", err);
                alert("Failed to delete path. Please try again.");
            }
        }
    };

    if (isLoading) {
        return (
            <div className="learning-path-page">
                <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
                <div className={`page-content loading-center ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>
                    <Loader2 size={48} className="spin text-orange" />
                    <p>Loading your learning paths...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="learning-path-page">
                <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
                <div className={`page-content dashboard-page ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>
                    <div className="container">
                        <div className="error-banner glass-card">
                            <AlertCircle size={24} className="text-error" />
                            <span>{error}</span>
                            {error.includes("session has expired") ? (
                                <button className="btn btn-primary btn-sm" onClick={() => navigate('/login')}>Log In</button>
                            ) : (
                                <button className="btn btn-secondary btn-sm" onClick={loadUserPaths}>Try Again</button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="learning-path-page">
            <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
            <div className={`page-content dashboard-page ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>
                <div className="container">
                    <motion.div 
                    className="dashboard-header"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="header-title-group">
                        <div className="header-icon-wrapper">
                            <Map size={28} className="text-orange" />
                        </div>
                        <div>
                            <h1>Learning Paths</h1>
                            <p>Track and manage your personalized AI-generated curricula.</p>
                        </div>
                    </div>
                    <button className="btn btn-primary" onClick={() => navigate('/learning-path/new')}>
                        <Plus size={18} /> Generate New Path
                    </button>
                </motion.div>

                {paths.length === 0 ? (
                    <motion.div 
                        className="empty-state glass-card"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.1 }}
                    >
                        <Compass size={64} className="text-orange orbit-animate" style={{ marginBottom: '24px' }} />
                        <h2>No Paths Yet</h2>
                        <p>You haven't generated any learning paths. Tell our AI what you want to learn, and we'll map out a custom step-by-step curriculum for you.</p>
                        <button className="btn btn-primary btn-lg" onClick={() => navigate('/learning-path/new')} style={{ marginTop: '24px' }}>
                            <Compass size={20} /> Generate Your First Path
                        </button>
                    </motion.div>
                ) : (
                    <motion.div 
                        className="paths-grid"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.1 }}
                    >
                        {paths.map((path, index) => {
                            const progressPercent = path.total_milestones > 0 
                                ? Math.round((path.completed_milestones / path.total_milestones) * 100) 
                                : 0;
                            
                            return (
                                <motion.div 
                                    key={path.id}
                                    className="path-card glass-card interactive-card"
                                    onClick={() => navigate(`/learning-path/${path.id}`)}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                >
                                    <div className="path-card-header">
                                        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                                            <span className={`status-badge ${path.status === 'completed' ? 'status-completed' : 'status-current'}`}>
                                                {path.status === 'completed' ? 'Completed' : 'Active'}
                                            </span>
                                            <span className="created-date">
                                                {new Date(path.created_at).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <button 
                                            className="btn-icon delete-btn" 
                                            style={{ color: 'var(--error)', opacity: 0.7, padding: '4px' }}
                                            onClick={(e) => handleDeletePath(e, path.id)}
                                            title="Delete Path"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                    
                                    <h3 className="path-card-title">{path.title}</h3>
                                    
                                    <div className="path-card-meta">
                                        <span><BookOpen size={14} /> {path.topic}</span>
                                        <span><Target size={14} /> {path.goal}</span>
                                        <span><Clock size={14} /> {path.deadline_weeks} weeks</span>
                                    </div>
                                    
                                    <div className="path-card-progress">
                                        <div className="progress-stats">
                                            <span>{path.completed_milestones} / {path.total_milestones} Milestones</span>
                                            <span className="percent">{progressPercent}%</span>
                                        </div>
                                        <div className="progress-bar">
                                            <div 
                                                className="progress-bar-fill" 
                                                style={{ width: `${progressPercent}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                    
                                    <div className="path-card-footer">
                                        <span>Continue Learning</span>
                                        <ChevronRight size={18} />
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                )}
            </div>
        </div>
        </div>
    );
}

export default LearningPathDashboard;
