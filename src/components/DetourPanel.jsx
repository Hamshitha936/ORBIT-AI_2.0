import { motion } from 'framer-motion';
import { AlertTriangle, MapPin, ArrowRight, X, CheckCircle } from 'lucide-react';
import './DetourPanel.css';

function DetourPanel({ detour, onAccept, onDismiss }) {
    // Parse detour if it's a string
    const detourData = typeof detour === 'string'
        ? { description: detour, steps: [] }
        : detour;

    return (
        <motion.div
            className="detour-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <motion.div
                className="detour-panel glass-card"
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
            >
                <button className="close-btn" onClick={onDismiss}>
                    <X size={20} />
                </button>

                <div className="detour-header">
                    <div className="detour-icon">
                        <AlertTriangle size={28} />
                    </div>
                    <div>
                        <h3>Route Recalculation</h3>
                        <p>We've found an alternative path to your destination</p>
                    </div>
                </div>

                <div className="detour-content">
                    <div className="detour-message">
                        <MapPin size={18} />
                        <p>{detourData.description || detour}</p>
                    </div>

                    {detourData.alternative_skills && (
                        <div className="alternative-skills">
                            <h4>Alternative Skills to Focus On:</h4>
                            <div className="skills-list">
                                {detourData.alternative_skills.map((skill, index) => (
                                    <span key={index} className="tag">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {detourData.bypass_project && (
                        <div className="bypass-project">
                            <h4>Recommended Bypass Project:</h4>
                            <div className="project-card">
                                <CheckCircle size={18} />
                                <span>{detourData.bypass_project}</span>
                            </div>
                        </div>
                    )}
                </div>

                <div className="detour-actions">
                    <button className="btn btn-secondary" onClick={onDismiss}>
                        Stay on Current Path
                    </button>
                    <button className="btn btn-primary" onClick={() => onAccept(detour)}>
                        Accept Detour
                        <ArrowRight size={18} />
                    </button>
                </div>
            </motion.div>
        </motion.div>
    );
}

export default DetourPanel;
