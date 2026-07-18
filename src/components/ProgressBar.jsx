import React from 'react';
import './ProgressBar.css'; // We'll add some specific layout styles if needed, though index.css has the base

function ProgressBar({ completed = 0, total = 0 }) {
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    return (
        <div className="progress-container">
            <div className="progress-text">
                <span className="progress-count">{completed} of {total} milestones complete</span>
                <span className="progress-percentage">({percentage}%)</span>
            </div>
            <div className="progress-bar">
                <div 
                    className="progress-bar-fill" 
                    style={{ width: `${percentage}%` }}
                ></div>
            </div>
        </div>
    );
}

export default ProgressBar;
