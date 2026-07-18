import { motion } from 'framer-motion';
import { Check, Clock, Play, AlertCircle, ChevronRight, RotateCcw, BookOpen } from 'lucide-react';
import RerouteButton from './RerouteButton';
import './MilestoneCard.css';

const statusConfig = {
    completed: {
        icon: <Check size={20} />,
        label: 'Completed',
        className: 'status-completed'
    },
    current: {
        icon: <Play size={20} />,
        label: 'In Progress',
        className: 'status-current'
    },
    upcoming: {
        icon: <Clock size={20} />,
        label: 'Upcoming',
        className: 'status-upcoming'
    },
    failed: {
        icon: <AlertCircle size={20} />,
        label: 'Needs Detour',
        className: 'status-failed'
    }
};

function MilestoneCard({
    milestone,
    status = 'upcoming',
    onToggleComplete,
    onRerouteSuccess,
    isExpanded,
    onToggleExpand,
    pathId
}) {
    const statusInfo = statusConfig[status];
    const stepNumber = milestone.order_index + 1;

    return (
        <motion.div
            className={`milestone-card glass-card ${statusInfo.className} ${isExpanded ? 'expanded' : ''}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: stepNumber * 0.1 }}
            layout
        >
            <div className="milestone-header" onClick={onToggleExpand}>
                <div className="step-indicator">
                    <div className="step-number">{stepNumber}</div>
                    <div className="step-connector"></div>
                </div>

                <div className="milestone-info">
                    <div className="milestone-title-row">
                        <h3 className="milestone-title">{milestone.title}</h3>
                        <span className="duration">
                            <Clock size={14} />
                            {milestone.week_range} ({milestone.estimated_hours}h)
                        </span>
                    </div>
                    <div className="milestone-meta">
                        <span className={`status-badge ${statusInfo.className}`}>
                            {statusInfo.icon}
                            {statusInfo.label}
                        </span>
                    </div>
                </div>

                <button className="expand-btn">
                    <ChevronRight size={20} />
                </button>
            </div>

            {isExpanded && (
                <motion.div
                    className="milestone-content"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <div className="actions-section">
                        {milestone.topics?.length > 0 && (
                            <>
                                <h5 className="section-subtitle">Topics Covered</h5>
                                <div className="topics-container">
                                    {milestone.topics.map((topic, index) => (
                                        <span key={`topic-${index}`} className="tag">{topic}</span>
                                    ))}
                                </div>
                            </>
                        )}
                        
                        {milestone.skills_gained?.length > 0 && (
                            <>
                                <h5 className="section-subtitle">Skills You'll Gain</h5>
                                <div className="topics-container">
                                    {milestone.skills_gained.map((skill, index) => (
                                        <span key={`skill-${index}`} className="tag tag-purple">{skill}</span>
                                    ))}
                                </div>
                            </>
                        )}

                        {milestone.resources?.length > 0 && (
                            <>
                                <h5 className="section-subtitle">Resources</h5>
                                <div className="resources-grid">
                                    {milestone.resources.map((resource, index) => {
                                        const isVideo = resource.type.toLowerCase().includes('video');
                                        return (
                                            <a key={index} href={resource.url} target="_blank" rel="noreferrer" className="resource-card">
                                                <div className="resource-icon">
                                                    {isVideo ? <Play size={16} /> : <BookOpen size={16} />}
                                                </div>
                                                <div className="resource-content">
                                                    <span className="resource-title">{resource.title}</span>
                                                    <span className="resource-type">{resource.type}</span>
                                                </div>
                                            </a>
                                        );
                                    })}
                                </div>
                            </>
                        )}
                    </div>

                    <div className="milestone-actions">
                        <label className="btn btn-success" style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <input 
                                type="checkbox" 
                                checked={milestone.is_completed}
                                onChange={(e) => {
                                    e.stopPropagation();
                                    onToggleComplete?.(milestone.id, e.target.checked);
                                }}
                                style={{ width: '18px', height: '18px' }}
                            />
                            {milestone.is_completed ? 'Marked Complete' : 'Mark as Complete'}
                        </label>
                        
                        {(!milestone.is_completed && status === 'current') && (
                            <div style={{ marginLeft: 'auto' }}>
                                <RerouteButton pathId={pathId} onRerouteSuccess={onRerouteSuccess} />
                            </div>
                        )}
                    </div>
                </motion.div>
            )}
        </motion.div>
    );
}

export default MilestoneCard;
