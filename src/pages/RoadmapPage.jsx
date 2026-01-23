import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Compass, AlertCircle, ArrowLeft } from 'lucide-react';
import NavigationMap from '../components/NavigationMap';
import './RoadmapPage.css';

function RoadmapPage() {
    const navigate = useNavigate();
    const [roadmapData, setRoadmapData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [profileData, setProfileData] = useState(null);
    const [destination, setDestination] = useState(null);

    useEffect(() => {
        // Load data from sessionStorage
        const storedRoadmap = sessionStorage.getItem('careerRoadmap');
        const storedProfile = sessionStorage.getItem('profileData');
        const storedDestination = sessionStorage.getItem('destination');

        if (storedRoadmap) {
            setRoadmapData(JSON.parse(storedRoadmap));
            setProfileData(storedProfile ? JSON.parse(storedProfile) : null);
            setDestination(storedDestination ? JSON.parse(storedDestination) : null);
        }

        // Simulate loading
        setTimeout(() => setIsLoading(false), 1000);
    }, []);

    const handleMilestoneComplete = (stepNumber) => {
        setRoadmapData(prev => {
            const updated = { ...prev };
            updated.navigation_steps = prev.navigation_steps.map((step, index) => {
                if (step.step_number === stepNumber) {
                    return { ...step, status: 'completed' };
                }
                if (step.step_number === stepNumber + 1) {
                    return { ...step, status: 'current' };
                }
                return step;
            });
            sessionStorage.setItem('careerRoadmap', JSON.stringify(updated));
            return updated;
        });
    };

    const handleMilestoneFailed = async (stepNumber) => {
        // Request detour from backend
        try {
            const response = await fetch('/api/reroute', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    profile: profileData,
                    destination: destination,
                    failedStep: stepNumber,
                    currentRoadmap: roadmapData
                })
            });

            const detourData = await response.json();

            setRoadmapData(prev => ({
                ...prev,
                navigation_steps: prev.navigation_steps.map(step =>
                    step.step_number === stepNumber
                        ? { ...step, status: 'failed' }
                        : step
                ),
                alternative_detour: detourData.detour
            }));
        } catch (error) {
            // Mock detour for demo
            const mockDetour = {
                description: "Don't worry! Here's an alternative path that bypasses this roadblock while still moving you toward your goal.",
                alternative_skills: ['Alternative Framework', 'Practical Project Experience', 'Self-paced Learning'],
                bypass_project: 'Build a portfolio project that demonstrates equivalent skills without requiring certification'
            };

            setRoadmapData(prev => ({
                ...prev,
                navigation_steps: prev.navigation_steps.map(step =>
                    step.step_number === stepNumber
                        ? { ...step, status: 'failed' }
                        : step
                ),
                alternative_detour: mockDetour
            }));
        }
    };

    const handleAcceptDetour = (detour) => {
        // Update roadmap with detour
        setRoadmapData(prev => ({
            ...prev,
            navigation_steps: prev.navigation_steps.map(step =>
                step.status === 'failed'
                    ? { ...step, status: 'current', milestone: 'Alternative Path: ' + step.milestone }
                    : step
            ),
            alternative_detour: null
        }));
    };

    const handleRequestNewRoute = () => {
        navigate('/profile');
    };

    if (!roadmapData && !isLoading) {
        return (
            <div className="roadmap-page">
                <div className="container">
                    <motion.div
                        className="no-roadmap glass-card"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <Compass size={64} className="icon" />
                        <h2>No Route Generated Yet</h2>
                        <p>You need to create your profile and select a career destination first.</p>
                        <Link to="/profile" className="btn btn-primary">
                            Start Your Journey
                        </Link>
                    </motion.div>
                </div>
            </div>
        );
    }

    return (
        <div className="roadmap-page">
            <div className="container">
                <div className="page-header">
                    <button
                        className="back-btn"
                        onClick={() => navigate('/profile')}
                    >
                        <ArrowLeft size={20} />
                        Back to Profile
                    </button>

                    {destination && (
                        <div className="destination-badge">
                            <span>Destination:</span>
                            <strong>{destination.title}</strong>
                        </div>
                    )}
                </div>

                <NavigationMap
                    roadmapData={roadmapData}
                    isLoading={isLoading}
                    onMilestoneComplete={handleMilestoneComplete}
                    onMilestoneFailed={handleMilestoneFailed}
                    onAcceptDetour={handleAcceptDetour}
                    onRequestNewRoute={handleRequestNewRoute}
                />
            </div>
        </div>
    );
}

export default RoadmapPage;
