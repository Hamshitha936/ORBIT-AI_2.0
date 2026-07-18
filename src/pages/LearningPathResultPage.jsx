import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { learningPathApi } from '../services/learningPathApi';
import ProgressBar from '../components/ProgressBar';
import PathTimeline from '../components/PathTimeline';
import { Loader2, AlertCircle, ArrowLeft, Download, MapPin, Target, Clock, BookOpen, TrendingUp, DollarSign, Briefcase, Zap } from 'lucide-react';
import './LearningPathResultPage.css';

function LearningPathResultPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [pathData, setPathData] = useState(null);
    const [milestones, setMilestones] = useState([]);
    
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [actionError, setActionError] = useState(null);

    useEffect(() => {
        loadPath();
    }, [id]);

    const loadPath = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await learningPathApi.getPath(id);
            setPathData(data);
            setMilestones(data.milestones || []);
        } catch (err) {
            let errorMsg = err.message;
            if (errorMsg.includes('SERVER_ERROR')) {
                errorMsg = "Our servers are experiencing high load. Couldn't load this path.";
            } else if (errorMsg.includes('NETWORK_ERROR')) {
                errorMsg = "Couldn't connect to the server. Please check your connection.";
            } else {
                errorMsg = "Couldn't load this path. It may not exist or you don't have access.";
            }
            setError(errorMsg);
        } finally {
            setIsLoading(false);
        }
    };

    const handleToggleComplete = async (milestoneId, isCompleted) => {
        // Optimistic update
        const previousMilestones = [...milestones];
        setMilestones(prev => prev.map(m => 
            m.id === milestoneId ? { ...m, is_completed: isCompleted } : m
        ));
        setActionError(null);

        try {
            await learningPathApi.updateMilestone(id, milestoneId, { is_completed: isCompleted });
        } catch (err) {
            // Revert on failure
            setMilestones(previousMilestones);
            setActionError("Failed to update milestone status. Please try again.");
            setTimeout(() => setActionError(null), 5000);
        }
    };

    const handleRerouteSuccess = (updatedPath) => {
        // The reroute endpoint returns the fully updated path object
        setPathData(updatedPath);
        setMilestones(updatedPath.milestones || []);
    };

    const handleExportJson = async () => {
        try {
            const data = await learningPathApi.getPath(id);
            const dataStr = JSON.stringify(data, null, 2);
            const dataBlob = new Blob([dataStr], { type: 'application/json' });
            const url = URL.createObjectURL(dataBlob);
            
            const link = document.createElement('a');
            link.href = url;
            link.download = `learning-path-${id}.json`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        } catch (err) {
            setActionError("Failed to export JSON.");
            setTimeout(() => setActionError(null), 3000);
        }
    };

    if (isLoading) {
        return (
            <div className="page-content loading-center">
                <Loader2 size={48} className="spin text-orange" />
                <p>Loading your learning path...</p>
            </div>
        );
    }

    if (error || !pathData) {
        return (
            <div className="page-content path-result-page">
                <div className="container">
                    <motion.div 
                        className="error-state glass-card"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <AlertCircle size={48} className="text-error" />
                        <h2>Oops!</h2>
                        <p>{error || "Couldn't load this path."}</p>
                        <button className="btn btn-primary" onClick={() => navigate('/learning-path')}>
                            <ArrowLeft size={18} /> Back to Dashboard
                        </button>
                    </motion.div>
                </div>
            </div>
        );
    }

    const completedCount = milestones.filter(m => m.is_completed).length;
    const totalCount = milestones.length;
    const careerContext = pathData.career_context;

    return (
        <div className="page-content path-result-page">
            <div className="container" style={{ maxWidth: '900px' }}>
                <motion.div 
                    className="path-header glass-card"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="header-top-row">
                        <button className="btn-icon" onClick={() => navigate('/learning-path')} title="Back to Dashboard">
                            <ArrowLeft size={20} />
                        </button>
                        <button className="btn btn-secondary btn-sm" onClick={handleExportJson}>
                            <Download size={16} /> Export as JSON
                        </button>
                    </div>

                    <div className="path-title-section">
                        <h1>{pathData.title}</h1>
                        <p className="path-topic">
                            <BookOpen size={18} /> {pathData.topic}
                        </p>
                        <p className="path-goal">
                            <Target size={18} /> Goal: {pathData.goal}
                        </p>
                    </div>

                    <div className="path-summary-badges">
                        <span className="badge"><Clock size={16} /> {pathData.deadline_weeks} weeks</span>
                        <span className="badge"><MapPin size={16} /> {pathData.hours_per_week} hrs/week</span>
                        <span className="badge" style={{ textTransform: 'capitalize' }}>
                            {pathData.current_level}
                        </span>
                    </div>

                    {careerContext && (
                        <motion.div 
                            className="career-outlook-card"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.15 }}
                        >
                            <div className="career-outlook-header">
                                <TrendingUp size={18} />
                                <h3>Career Outlook</h3>
                            </div>
                            <div className="career-outlook-grid">
                                <div className="career-stat">
                                    <DollarSign size={16} className="stat-icon salary" />
                                    <div>
                                        <span className="stat-label">Salary Range</span>
                                        <span className="stat-value">{careerContext.avg_salary_range}</span>
                                    </div>
                                </div>
                                <div className="career-stat">
                                    <Zap size={16} className="stat-icon demand" />
                                    <div>
                                        <span className="stat-label">Market Demand</span>
                                        <span className="stat-value">{careerContext.demand_level}</span>
                                    </div>
                                </div>
                                <div className="career-stat full-width">
                                    <Briefcase size={16} className="stat-icon roles" />
                                    <div>
                                        <span className="stat-label">Related Roles</span>
                                        <span className="stat-value">{careerContext.related_roles?.join(' · ')}</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {actionError && (
                        <div className="action-error-banner">
                            <AlertCircle size={16} /> {actionError}
                        </div>
                    )}

                    <div className="path-progress-section">
                        <ProgressBar completed={completedCount} total={totalCount} />
                    </div>
                </motion.div>

                <motion.div 
                    className="path-timeline-container"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    <PathTimeline 
                        pathId={id} 
                        milestones={milestones} 
                        onToggleComplete={handleToggleComplete}
                        onRerouteSuccess={handleRerouteSuccess}
                    />
                </motion.div>
            </div>
        </div>
    );
}

export default LearningPathResultPage;
