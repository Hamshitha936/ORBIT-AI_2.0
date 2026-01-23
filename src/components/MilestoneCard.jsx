import { motion } from 'framer-motion';
import { Check, Clock, Play, AlertCircle, ChevronRight, RotateCcw } from 'lucide-react';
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
    stepNumber,
    actions,
    duration,
    status = 'upcoming',
    onMarkComplete,
    onMarkFailed,
    isExpanded,
    onToggleExpand
}) {
    const statusInfo = statusConfig[status];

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
                    <h4 className="milestone-title">{milestone}</h4>
                    <div className="milestone-meta">
                        <span className={`status-badge ${statusInfo.className}`}>
                            {statusInfo.icon}
                            {statusInfo.label}
                        </span>
                        <span className="duration">
                            <Clock size={14} />
                            {duration}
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
                        <h5>Action Items</h5>
                        <ul className="actions-list">
                            {actions.map((action, index) => (
                                <li key={index} className="action-item">
                                    <span className="action-bullet"></span>
                                    {action}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {status === 'current' && (
                        <div className="milestone-actions">
                            <button
                                className="btn btn-success"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onMarkComplete?.();
                                }}
                            >
                                <Check size={18} />
                                Mark Complete
                            </button>
                            <button
                                className="btn btn-danger"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onMarkFailed?.();
                                }}
                            >
                                <AlertCircle size={18} />
                                I'm Stuck
                            </button>
                        </div>
                    )}

                    {status === 'failed' && (
                        <div className="detour-notice">
                            <AlertCircle size={18} />
                            <span>Click "Request Detour" to get an alternative path</span>
                            <button className="btn btn-secondary" onClick={onMarkFailed}>
                                <RotateCcw size={16} />
                                Request Detour
                            </button>
                        </div>
                    )}
                </motion.div>
            )}
        </motion.div>
    );
}

export default MilestoneCard;
