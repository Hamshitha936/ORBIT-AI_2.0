import React, { useState } from 'react';
import { learningPathApi } from '../services/learningPathApi';
import { AlertCircle, RotateCcw, X, Loader2 } from 'lucide-react';
import './RerouteButton.css';

function RerouteButton({ pathId, onRerouteSuccess }) {
    const [isOpen, setIsOpen] = useState(false);
    const [reason, setReason] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!reason.trim()) return;

        setIsSubmitting(true);
        setError(null);

        try {
            const updatedPath = await learningPathApi.reroutePath(pathId, reason);
            setIsOpen(false);
            setReason('');
            if (onRerouteSuccess) {
                onRerouteSuccess(updatedPath);
            }
        } catch (err) {
            let errorMsg = err.message;
            if (errorMsg.includes('SERVER_ERROR')) {
                errorMsg = "Reroute failed, please try again. Our AI service is experiencing high load.";
            } else if (errorMsg.includes('NETWORK_ERROR')) {
                errorMsg = "Reroute failed. Please check your internet connection and try again.";
            } else {
                errorMsg = "Reroute failed, please try again.";
            }
            setError(errorMsg);
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!isOpen) {
        return (
            <button className="btn btn-danger reroute-btn" onClick={() => setIsOpen(true)}>
                <AlertCircle size={18} />
                I'm struggling / behind schedule
            </button>
        );
    }

    return (
        <div className="reroute-form-container glass-card">
            <div className="reroute-form-header">
                <h5>Request a Detour</h5>
                <button 
                    className="close-btn" 
                    onClick={() => {
                        setIsOpen(false);
                        setError(null);
                    }}
                    disabled={isSubmitting}
                >
                    <X size={18} />
                </button>
            </div>
            
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label className="form-label" htmlFor="struggle_reason">What's going on?</label>
                    <textarea
                        id="struggle_reason"
                        className="form-input"
                        placeholder="e.g. I don't understand React hooks, or I only have 2 hours this week..."
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        disabled={isSubmitting}
                        rows={3}
                        required
                    />
                </div>

                {error && (
                    <div className="error-message">
                        <AlertCircle size={16} />
                        <span>{error}</span>
                    </div>
                )}

                <div className="reroute-form-actions">
                    <button 
                        type="button" 
                        className="btn btn-secondary"
                        onClick={() => setIsOpen(false)}
                        disabled={isSubmitting}
                    >
                        Cancel
                    </button>
                    <button 
                        type="submit" 
                        className="btn btn-primary"
                        disabled={!reason.trim() || isSubmitting}
                    >
                        {isSubmitting ? (
                            <>
                                <Loader2 size={18} className="spin" />
                                Rerouting...
                            </>
                        ) : (
                            <>
                                <RotateCcw size={18} />
                                Reroute Path
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default RerouteButton;
