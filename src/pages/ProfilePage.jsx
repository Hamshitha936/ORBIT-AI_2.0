import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Rocket, ArrowLeft, ArrowRight, Loader } from 'lucide-react';
import StudentProfileForm from '../components/StudentProfileForm';
import DestinationSelector from '../components/DestinationSelector';
import './ProfilePage.css';

function ProfilePage() {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [profileData, setProfileData] = useState(null);
    const [selectedDestination, setSelectedDestination] = useState(null);
    const [isGenerating, setIsGenerating] = useState(false);

    const handleProfileSubmit = (data) => {
        setProfileData(data);
        setStep(2);
    };

    const handleDestinationSelect = (destination) => {
        setSelectedDestination(destination);
    };

    const generateRoadmap = async () => {
        if (!profileData || !selectedDestination) return;

        setIsGenerating(true);

        try {
            const response = await fetch('/api/generate-roadmap', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    profile: profileData,
                    destination: selectedDestination
                })
            });

            const data = await response.json();

            // Store roadmap data in sessionStorage for the roadmap page
            sessionStorage.setItem('careerRoadmap', JSON.stringify(data));
            sessionStorage.setItem('profileData', JSON.stringify(profileData));
            sessionStorage.setItem('destination', JSON.stringify(selectedDestination));

            navigate('/roadmap');
        } catch (error) {
            console.error('Error generating roadmap:', error);
            // For demo, generate a mock roadmap if API fails
            const mockRoadmap = generateMockRoadmap(profileData, selectedDestination);
            sessionStorage.setItem('careerRoadmap', JSON.stringify(mockRoadmap));
            sessionStorage.setItem('profileData', JSON.stringify(profileData));
            sessionStorage.setItem('destination', JSON.stringify(selectedDestination));
            navigate('/roadmap');
        } finally {
            setIsGenerating(false);
        }
    };

    const generateMockRoadmap = (profile, destination) => {
        const roleSteps = {
            'fullstack': [
                { milestone: 'Master Frontend Fundamentals', actions: ['Complete React course', 'Build 3 frontend projects', 'Learn state management (Redux/Zustand)'], duration: '6 weeks' },
                { milestone: 'Backend Development Basics', actions: ['Learn Node.js and Express', 'Build REST APIs', 'Understand authentication & authorization'], duration: '5 weeks' },
                { milestone: 'Database Proficiency', actions: ['Master SQL with PostgreSQL', 'Learn MongoDB basics', 'Practice database design patterns'], duration: '4 weeks' },
                { milestone: 'Full Stack Projects', actions: ['Build end-to-end application', 'Deploy to cloud platform', 'Implement CI/CD pipeline'], duration: '6 weeks' },
                { milestone: 'Job Preparation', actions: ['Create portfolio website', 'Practice coding interviews', 'Apply to 10+ positions weekly'], duration: '4 weeks' }
            ],
            'data-scientist': [
                { milestone: 'Python & Statistics Mastery', actions: ['Complete Python for Data Science', 'Learn NumPy, Pandas thoroughly', 'Study statistical concepts'], duration: '6 weeks' },
                { milestone: 'Data Visualization & Analysis', actions: ['Master Matplotlib, Seaborn', 'Learn Tableau or PowerBI', 'Complete 5 data analysis projects'], duration: '4 weeks' },
                { milestone: 'Machine Learning Foundations', actions: ['Complete ML course (Andrew Ng)', 'Implement core algorithms from scratch', 'Practice on Kaggle competitions'], duration: '8 weeks' },
                { milestone: 'Deep Learning & Specialization', actions: ['Learn TensorFlow or PyTorch', 'Complete deep learning specialization', 'Choose specialization area'], duration: '6 weeks' },
                { milestone: 'Portfolio & Job Hunt', actions: ['Build impressive project portfolio', 'Contribute to open source', 'Network on LinkedIn'], duration: '4 weeks' }
            ],
            'default': [
                { milestone: 'Foundation Skills', actions: ['Master core programming language', 'Learn version control (Git)', 'Understand development best practices'], duration: '4 weeks' },
                { milestone: 'Specialized Knowledge', actions: ['Complete relevant online courses', 'Get certified if applicable', 'Build foundational projects'], duration: '6 weeks' },
                { milestone: 'Hands-on Projects', actions: ['Build 3-4 portfolio projects', 'Contribute to open source', 'Document your work'], duration: '6 weeks' },
                { milestone: 'Advanced Concepts', actions: ['Learn system design basics', 'Study architecture patterns', 'Explore emerging technologies'], duration: '4 weeks' },
                { milestone: 'Career Launch', actions: ['Optimize LinkedIn profile', 'Practice interviews', 'Apply strategically'], duration: '4 weeks' }
            ]
        };

        const steps = roleSteps[destination.id] || roleSteps['default'];

        return {
            status: 'success',
            route_summary: `Personalized roadmap to become a ${destination.title} based on your current skills: ${profile.skills.slice(0, 3).join(', ')}`,
            navigation_steps: steps.map((step, index) => ({
                step_number: index + 1,
                milestone: step.milestone,
                actions: step.actions,
                duration: step.duration,
                status: index === 0 ? 'current' : 'upcoming'
            })),
            alternative_detour: null
        };
    };

    return (
        <div className="profile-page">
            <div className="container">
                {/* Progress Steps */}
                <div className="progress-steps">
                    <div className={`step ${step >= 1 ? 'active' : ''}`}>
                        <span className="step-number">1</span>
                        <span className="step-label">Your Profile</span>
                    </div>
                    <div className="step-connector"></div>
                    <div className={`step ${step >= 2 ? 'active' : ''}`}>
                        <span className="step-number">2</span>
                        <span className="step-label">Destination</span>
                    </div>
                    <div className="step-connector"></div>
                    <div className={`step ${step >= 3 ? 'active' : ''}`}>
                        <span className="step-number">3</span>
                        <span className="step-label">Generate Route</span>
                    </div>
                </div>

                {/* Form Content */}
                <div className="form-container">
                    {step === 1 && (
                        <StudentProfileForm
                            onSubmit={handleProfileSubmit}
                            initialData={profileData}
                        />
                    )}

                    {step === 2 && (
                        <div className="step-2-content">
                            <DestinationSelector
                                onSelect={handleDestinationSelect}
                                selectedRole={selectedDestination}
                            />

                            <div className="step-actions">
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => setStep(1)}
                                >
                                    <ArrowLeft size={18} />
                                    Back
                                </button>

                                <button
                                    className="btn btn-primary"
                                    disabled={!selectedDestination || isGenerating}
                                    onClick={generateRoadmap}
                                >
                                    {isGenerating ? (
                                        <>
                                            <Loader size={18} className="animate-spin" />
                                            Generating...
                                        </>
                                    ) : (
                                        <>
                                            Generate Roadmap
                                            <Rocket size={18} />
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ProfilePage;
