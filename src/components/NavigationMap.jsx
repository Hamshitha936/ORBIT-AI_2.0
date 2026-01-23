import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Map, Flag, Compass, RefreshCw } from 'lucide-react';
import MilestoneCard from './MilestoneCard';
import DetourPanel from './DetourPanel';
import './NavigationMap.css';

function NavigationMap({
    roadmapData,
    onMilestoneComplete,
    onMilestoneFailed,
    onAcceptDetour,
    onRequestNewRoute,
    isLoading
}) {
    const [expandedStep, setExpandedStep] = useState(1);
    const [showDetour, setShowDetour] = useState(false);

    if (isLoading) {
        return (
            <div className="navigation-map loading">
                <div className="loading-content">
                    <div className="loading-icon">
                        <Compass size={48} className="animate-spin" />
                    </div>
                    <h3>Calculating Your Route...</h3>
                    <p>Analyzing your skills and market trends</p>
                </div>
            </div>
        );
    }

    if (!roadmapData) {
        return (
            <div className="navigation-map empty">
                <div className="empty-content">
                    <Map size={64} />
                    <h3>No Route Generated Yet</h3>
                    <p>Complete your profile to generate your career roadmap</p>
                </div>
            </div>
        );
    }

    const handleMilestoneFailed = (stepNumber) => {
        setShowDetour(true);
        onMilestoneFailed?.(stepNumber);
    };

    const handleAcceptDetour = (detour) => {
        setShowDetour(false);
        onAcceptDetour?.(detour);
    };

    return (
        <div className="navigation-map">
            <div className="map-header">
                <div className="route-info">
                    <h2>
                        <Flag size={24} />
                        Your Career Route
                    </h2>
                    <p className="route-summary">{roadmapData.route_summary}</p>
                </div>

                <button
                    className="btn btn-secondary"
                    onClick={onRequestNewRoute}
                >
                    <RefreshCw size={18} />
                    Recalculate Route
                </button>
            </div>

            <div className="progress-overview glass-card">
                <div className="progress-stats">
                    <div className="stat">
                        <span className="stat-value">
                            {roadmapData.navigation_steps.filter(s => s.status === 'completed').length}
                        </span>
                        <span className="stat-label">Completed</span>
                    </div>
                    <div className="stat">
                        <span className="stat-value">
                            {roadmapData.navigation_steps.filter(s => s.status === 'current').length}
                        </span>
                        <span className="stat-label">In Progress</span>
                    </div>
                    <div className="stat">
                        <span className="stat-value">
                            {roadmapData.navigation_steps.filter(s => s.status === 'upcoming').length}
                        </span>
                        <span className="stat-label">Remaining</span>
                    </div>
                </div>

                <div className="progress-bar">
                    <div
                        className="progress-bar-fill"
                        style={{
                            width: `${(roadmapData.navigation_steps.filter(s => s.status === 'completed').length / roadmapData.navigation_steps.length) * 100}%`
                        }}
                    ></div>
                </div>
            </div>

            <div className="milestones-container">
                <AnimatePresence>
                    {roadmapData.navigation_steps.map((step) => (
                        <MilestoneCard
                            key={step.step_number}
                            stepNumber={step.step_number}
                            milestone={step.milestone}
                            actions={step.actions}
                            duration={step.duration}
                            status={step.status}
                            isExpanded={expandedStep === step.step_number}
                            onToggleExpand={() => setExpandedStep(
                                expandedStep === step.step_number ? null : step.step_number
                            )}
                            onMarkComplete={() => onMilestoneComplete?.(step.step_number)}
                            onMarkFailed={() => handleMilestoneFailed(step.step_number)}
                        />
                    ))}
                </AnimatePresence>
            </div>

            <AnimatePresence>
                {showDetour && roadmapData.alternative_detour && (
                    <DetourPanel
                        detour={roadmapData.alternative_detour}
                        onAccept={handleAcceptDetour}
                        onDismiss={() => setShowDetour(false)}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}

export default NavigationMap;
