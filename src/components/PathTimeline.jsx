import React, { useState } from 'react';
import MilestoneCard from './MilestoneCard';
import './PathTimeline.css';

function PathTimeline({ pathId, milestones = [], onToggleComplete, onRerouteSuccess }) {
    const [expandedId, setExpandedId] = useState(null);

    // Find the first incomplete milestone to mark as 'current'
    const currentMilestoneIndex = milestones.findIndex(m => !m.is_completed);

    const handleToggleExpand = (id) => {
        setExpandedId(prev => prev === id ? null : id);
    };

    return (
        <div className="path-timeline">
            {milestones.map((milestone, index) => {
                let status = 'upcoming';
                if (milestone.is_completed) {
                    status = 'completed';
                } else if (index === currentMilestoneIndex) {
                    status = 'current';
                }

                // If a milestone was explicitly flagged, we could check milestone.struggle_flagged here,
                // but since RerouteButton handles the action directly now, we just rely on 'current' vs 'upcoming'

                return (
                    <MilestoneCard
                        key={milestone.id}
                        milestone={milestone}
                        status={status}
                        isExpanded={expandedId === milestone.id}
                        onToggleExpand={() => handleToggleExpand(milestone.id)}
                        onToggleComplete={onToggleComplete}
                        pathId={pathId}
                        onRerouteSuccess={onRerouteSuccess}
                    />
                );
            })}
        </div>
    );
}

export default PathTimeline;
