import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
    Map, Train, CheckCircle, Circle, Clock, Calendar,
    ChevronRight, Award, Sparkles, RefreshCw, Lock, Target,
    X, Plus, Search, AlertTriangle, PartyPopper, Rocket, Star, Zap
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import TranslatedText from '../components/TranslatedText';
import './LearningRoadmapPage.css';

const GEMINI_API_KEY = 'AIzaSyDXKdtKKTVaDGF4n0q6Ad8u-s2tbuqjXIQ';

// Provider logos
const providers = {
    'Google': 'https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png',
    'IBM': 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/IBM_logo.svg/200px-IBM_logo.svg.png',
    'Coursera': 'https://d3njjcbhbojbot.cloudfront.net/web/images/favicons/android-chrome-192x192.png',
    'Microsoft': 'https://img-prod-cms-rt-microsoft-com.akamaized.net/cms/api/am/imageFileData/RE1Mu3b?ver=5c31',
    'Udemy': 'https://www.udemy.com/staticx/udemy/images/v7/logo-udemy.svg',
    'LinkedIn': 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/LinkedIn_logo_initials.png/100px-LinkedIn_logo_initials.png',
    'AWS': 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Amazon_Web_Services_Logo.svg/200px-Amazon_Web_Services_Logo.svg.png',
    'Meta': 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Meta_Platforms_Inc._logo.svg/200px-Meta_Platforms_Inc._logo.svg.png',
    'freeCodeCamp': 'https://cdn.freecodecamp.org/platform/universal/fcc_primary.svg',
    'edX': 'https://www.edx.org/images/logos/edx-logo-elm.svg'
};

// Career track options
const careerOptions = [
    'Full Stack Developer', 'Frontend Developer', 'Backend Developer',
    'Data Scientist', 'Machine Learning Engineer', 'AI Engineer',
    'DevOps Engineer', 'Cloud Architect', 'Cybersecurity Analyst',
    'Mobile Developer', 'Product Manager', 'UI/UX Designer',
    'Data Analyst', 'Software Engineer', 'Blockchain Developer'
];

// Encouraging messages for task completion
const encouragingMessages = [
    { title: "Awesome Work! 🎉", message: "You're making great progress! Keep the momentum going!", icon: PartyPopper },
    { title: "Fantastic! 🚀", message: "One step closer to your dream career!", icon: Rocket },
    { title: "You're on Fire! 🔥", message: "Your dedication is inspiring! Keep it up!", icon: Zap },
    { title: "Brilliant! ⭐", message: "Every task completed is a step towards success!", icon: Star },
    { title: "Amazing Progress! 🏆", message: "You're building skills that will last a lifetime!", icon: Award },
    { title: "Keep Going! 💪", message: "Champions are made one task at a time!", icon: Sparkles }
];

// Milestone completion messages
const milestoneMessages = [
    { title: "🎊 Milestone Completed!", message: "Congratulations! You've conquered this milestone. The train is moving to your next destination!" },
    { title: "🏅 Achievement Unlocked!", message: "You've demonstrated incredible commitment. Ready for the next challenge?" },
    { title: "🌟 Level Up!", message: "You're officially advancing! Your skills are growing stronger!" }
];

function LearningRoadmapPage() {
    const { profileCompleted } = useAuth();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [showInterestModal, setShowInterestModal] = useState(false);
    const [selectedCareer, setSelectedCareer] = useState('');
    const [customCareer, setCustomCareer] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [roadmap, setRoadmap] = useState(null);
    const [selectedMilestone, setSelectedMilestone] = useState(null);
    const [trainPosition, setTrainPosition] = useState(0);

    // Popup states
    const [showOrderWarning, setShowOrderWarning] = useState(false);
    const [showEncouragement, setShowEncouragement] = useState(false);
    const [showMilestoneComplete, setShowMilestoneComplete] = useState(false);
    const [currentEncouragement, setCurrentEncouragement] = useState(null);
    const [currentMilestoneMsg, setCurrentMilestoneMsg] = useState(null);

    // Load saved roadmap
    useEffect(() => {
        const saved = localStorage.getItem('learningRoadmap');
        if (saved) {
            const data = JSON.parse(saved);
            setRoadmap(data);
            setSelectedCareer(data.track);
        }
    }, []);

    // Calculate train position based on completed milestones and keep selectedMilestone in sync
    useEffect(() => {
        if (!roadmap?.milestones) return;
        const completedCount = roadmap.milestones.filter(m => m.status === 'completed').length;
        const currentIndex = roadmap.milestones.findIndex(m => m.status === 'current');
        setTrainPosition(currentIndex >= 0 ? currentIndex : completedCount);

        // Keep selectedMilestone in sync with roadmap updates
        if (selectedMilestone) {
            const updatedMilestone = roadmap.milestones.find(m => m.id === selectedMilestone.id);
            if (updatedMilestone) {
                setSelectedMilestone(updatedMilestone);
            }
        } else {
            // Auto-select current milestone if none selected
            const current = roadmap.milestones.find(m => m.status === 'current');
            if (current) {
                setSelectedMilestone(current);
            }
        }
    }, [roadmap]);

    // Generate roadmap with AI
    const generateRoadmap = async () => {
        const career = selectedCareer || customCareer;
        if (!career) return;

        setIsLoading(true);

        try {
            const prompt = `You are a career learning path expert. Create a detailed learning roadmap for someone who wants to become a ${career}.

Generate a 6-milestone learning path in JSON format (ONLY JSON, no markdown):
{
    "track": "${career}",
    "totalDuration": "<e.g. 6 months>",
    "milestones": [
        {
            "id": 1,
            "title": "<milestone title, e.g. HTML & CSS Fundamentals>",
            "provider": "<one of: Google, IBM, Coursera, Microsoft, Udemy, Meta, AWS, freeCodeCamp, edX>",
            "deadline": "<date in YYYY-MM-DD format, starting from today and spaced 3-4 weeks apart>",
            "duration": "<e.g. 2 weeks, 3 weeks>",
            "status": "<first is 'current', rest are 'upcoming'>",
            "tasks": [
                {"id": 1, "title": "<specific task>", "done": false},
                {"id": 2, "title": "<specific task>", "done": false},
                {"id": 3, "title": "<specific task>", "done": false}
            ]
        }
    ]
}

IMPORTANT:
- Create exactly 6 milestones for a complete learning path
- Use realistic providers (Google, Coursera, Udemy, Microsoft, IBM, Meta, AWS)
- First milestone status should be "current", others "upcoming"
- Each milestone should have 3-5 specific actionable tasks
- Deadlines should start from today (${new Date().toISOString().split('T')[0]}) and be spaced 2-4 weeks apart
- Make the path progressive from beginner to advanced`;

            const response = await fetch(
                `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        contents: [{ parts: [{ text: prompt }] }],
                        generationConfig: { temperature: 0.7, maxOutputTokens: 4000 }
                    })
                }
            );

            const data = await response.json();
            const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

            if (text) {
                const jsonMatch = text.match(/\{[\s\S]*\}/);
                if (jsonMatch) {
                    const result = JSON.parse(jsonMatch[0]);
                    setRoadmap(result);
                    localStorage.setItem('learningRoadmap', JSON.stringify(result));
                    setSelectedMilestone(result.milestones?.[0]);
                }
            }
        } catch (err) {
            console.error('Error generating roadmap:', err);
        } finally {
            setIsLoading(false);
            setShowInterestModal(false);
        }
    };

    // Calculate days until deadline
    const getDaysUntil = (deadline) => {
        const today = new Date();
        const deadlineDate = new Date(deadline);
        const diffTime = deadlineDate - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    };

    // Check if task can be toggled (must be current milestone)
    const canToggleTask = (milestone) => {
        return milestone.status === 'current' || milestone.status === 'completed';
    };

    // Handle task click with order validation
    const handleTaskClick = (milestone, task) => {
        // Check if trying to complete task from upcoming milestone
        if (milestone.status === 'upcoming') {
            setShowOrderWarning(true);
            setTimeout(() => setShowOrderWarning(false), 3000);
            return;
        }

        // If unchecking a task, just do it
        if (task.done) {
            toggleTask(milestone.id, task.id, false);
            return;
        }

        // Completing a task - show encouragement
        const randomEncouragement = encouragingMessages[Math.floor(Math.random() * encouragingMessages.length)];
        setCurrentEncouragement(randomEncouragement);
        setShowEncouragement(true);

        // Complete the task immediately
        toggleTask(milestone.id, task.id, true);

        // Auto-dismiss encouragement after 2 seconds
        setTimeout(() => {
            setShowEncouragement(false);
        }, 2000);
    };

    // Toggle task completion
    const toggleTask = (milestoneId, taskId, isCompleting) => {
        setRoadmap(prev => {
            const updated = { ...prev };
            let milestoneJustCompleted = false;

            updated.milestones = prev.milestones.map(milestone => {
                if (milestone.id === milestoneId) {
                    const updatedTasks = milestone.tasks.map(task =>
                        task.id === taskId ? { ...task, done: !task.done } : task
                    );

                    // Check if all tasks are completed
                    const allDone = updatedTasks.every(t => t.done);

                    if (allDone && milestone.status === 'current') {
                        milestoneJustCompleted = true;
                    }

                    return {
                        ...milestone,
                        tasks: updatedTasks,
                        status: allDone ? 'completed' : milestone.status
                    };
                }
                return milestone;
            });

            // If current milestone completed, mark next as current
            const currentIndex = updated.milestones.findIndex(m => m.id === milestoneId);
            if (updated.milestones[currentIndex]?.status === 'completed' &&
                updated.milestones[currentIndex + 1]?.status === 'upcoming') {
                updated.milestones[currentIndex + 1].status = 'current';
            }

            // Show milestone completion popup
            if (milestoneJustCompleted) {
                const randomMilestoneMsg = milestoneMessages[Math.floor(Math.random() * milestoneMessages.length)];
                setCurrentMilestoneMsg(randomMilestoneMsg);
                setTimeout(() => {
                    setShowEncouragement(false);
                    setShowMilestoneComplete(true);
                }, 1500);

                // Move to next milestone after delay
                setTimeout(() => {
                    setShowMilestoneComplete(false);
                    const nextMilestone = updated.milestones[currentIndex + 1];
                    if (nextMilestone) {
                        setSelectedMilestone(nextMilestone);
                    }
                }, 4000);
            }

            localStorage.setItem('learningRoadmap', JSON.stringify(updated));
            return updated;
        });
    };

    // Calculate milestone progress
    const getMilestoneProgress = (milestone) => {
        if (!milestone?.tasks?.length) return 0;
        const done = milestone.tasks.filter(t => t.done).length;
        return Math.round((done / milestone.tasks.length) * 100);
    };

    // Lock check
    if (!profileCompleted) {
        return (
            <div className="learning-roadmap-page">
                <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
                <main className={`page-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>
                    <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
                        <motion.div
                            className="locked-card glass-card"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            style={{ textAlign: 'center', padding: '60px 40px', maxWidth: '500px' }}
                        >
                            <Lock size={64} style={{ color: 'var(--orange-400)', marginBottom: '24px' }} />
                            <h2><TranslatedText>Learning Roadmap Locked</TranslatedText></h2>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
                                <TranslatedText>Complete your academic profile to unlock your personalized learning roadmap.</TranslatedText>
                            </p>
                            <button className="btn btn-primary" onClick={() => navigate('/academic-profile')}>
                                <TranslatedText>Complete Profile</TranslatedText>
                            </button>
                        </motion.div>
                    </div>
                </main>
            </div>
        );
    }

    return (
        <div className="learning-roadmap-page">
            <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
            <main className={`page-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>
                <div className="roadmap-container">
                    {/* Header */}
                    <motion.div
                        className="roadmap-header"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div className="header-content">
                            <div className="header-icon">
                                <Map size={28} />
                            </div>
                            <div>
                                <h1><TranslatedText>Learning Roadmap</TranslatedText></h1>
                                <p>
                                    {roadmap ? (
                                        <><TranslatedText>Track your journey to becoming a</TranslatedText> {roadmap.track}</>
                                    ) : (
                                        <TranslatedText>Create your personalized learning path</TranslatedText>
                                    )}
                                </p>
                            </div>
                        </div>
                        <button className="btn btn-primary" onClick={() => setShowInterestModal(true)}>
                            <Sparkles size={18} />
                            {roadmap ? <TranslatedText>Change Career Path</TranslatedText> : <TranslatedText>Generate Roadmap</TranslatedText>}
                        </button>
                    </motion.div>

                    {roadmap ? (
                        <>
                            {/* Track Badge */}
                            <div className="track-badge-container">
                                <div className="track-badge">
                                    <Target size={16} />
                                    <span>{roadmap.track}</span>
                                    <span className="duration">{roadmap.totalDuration}</span>
                                </div>
                            </div>

                            <div className="roadmap-content">
                                {/* Train Track - Center */}
                                <div className="train-track-section">
                                    <div className="train-track">
                                        {/* Track Line */}
                                        <div className="track-line">
                                            <div
                                                className="track-progress"
                                                style={{ height: `${(trainPosition / (roadmap.milestones.length - 1)) * 100}%` }}
                                            />
                                        </div>

                                        {/* Animated Train */}
                                        <motion.div
                                            className="train-icon"
                                            animate={{
                                                top: `${(trainPosition / (roadmap.milestones.length - 1)) * 100}%`
                                            }}
                                            transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
                                        >
                                            <Train size={24} />
                                        </motion.div>

                                        {/* Stations */}
                                        {roadmap.milestones.map((milestone, index) => (
                                            <motion.div
                                                key={milestone.id}
                                                className={`station ${milestone.status} ${selectedMilestone?.id === milestone.id ? 'selected' : ''}`}
                                                style={{ top: `${(index / (roadmap.milestones.length - 1)) * 100}%` }}
                                                onClick={() => setSelectedMilestone(milestone)}
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: index * 0.1 }}
                                            >
                                                {/* Station Circle */}
                                                <div className="station-marker">
                                                    {milestone.status === 'completed' ? (
                                                        <CheckCircle size={24} />
                                                    ) : milestone.status === 'current' ? (
                                                        <div className="pulse-ring">
                                                            <Circle size={24} />
                                                        </div>
                                                    ) : (
                                                        <Circle size={24} />
                                                    )}
                                                </div>

                                                {/* Station Card */}
                                                <div className="station-card glass-card">
                                                    <div className="station-header">
                                                        <img
                                                            src={providers[milestone.provider]}
                                                            alt={milestone.provider}
                                                            className="provider-logo"
                                                            onError={(e) => e.target.style.display = 'none'}
                                                        />
                                                        <span className="provider-name">{milestone.provider}</span>
                                                    </div>
                                                    <h3>{milestone.title}</h3>
                                                    <div className="station-meta">
                                                        <span className="duration">
                                                            <Clock size={14} />
                                                            {milestone.duration}
                                                        </span>
                                                        <span className={`deadline ${getDaysUntil(milestone.deadline) < 0 ? 'overdue' : getDaysUntil(milestone.deadline) <= 7 ? 'soon' : ''}`}>
                                                            <Calendar size={14} />
                                                            {getDaysUntil(milestone.deadline) < 0
                                                                ? <TranslatedText>Overdue</TranslatedText>
                                                                : getDaysUntil(milestone.deadline) === 0
                                                                    ? <TranslatedText>Due Today</TranslatedText>
                                                                    : <>{getDaysUntil(milestone.deadline)} <TranslatedText>days left</TranslatedText></>
                                                            }
                                                        </span>
                                                    </div>
                                                    <div className="progress-bar">
                                                        <div
                                                            className="progress-fill"
                                                            style={{ width: `${getMilestoneProgress(milestone)}%` }}
                                                        />
                                                    </div>
                                                    <span className="progress-text">{getMilestoneProgress(milestone)}% <TranslatedText>complete</TranslatedText></span>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>

                                {/* Task Checklist - Right Side */}
                                <div className="tasks-section">
                                    <AnimatePresence mode="wait">
                                        {selectedMilestone ? (
                                            <motion.div
                                                key={selectedMilestone.id}
                                                className="task-panel glass-card"
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -20 }}
                                            >
                                                <div className="task-panel-header">
                                                    <div className="milestone-info">
                                                        <img
                                                            src={providers[selectedMilestone.provider]}
                                                            alt={selectedMilestone.provider}
                                                            className="provider-logo-lg"
                                                            onError={(e) => e.target.style.display = 'none'}
                                                        />
                                                        <div>
                                                            <h2>{selectedMilestone.title}</h2>
                                                            <p><TranslatedText>Provided by</TranslatedText> {selectedMilestone.provider}</p>
                                                        </div>
                                                    </div>
                                                    <div className={`status-badge ${selectedMilestone.status}`}>
                                                        {selectedMilestone.status === 'completed' && <><CheckCircle size={16} /> <TranslatedText>Completed</TranslatedText></>}
                                                        {selectedMilestone.status === 'current' && <><Sparkles size={16} /> <TranslatedText>In Progress</TranslatedText></>}
                                                        {selectedMilestone.status === 'upcoming' && <><Lock size={16} /> <TranslatedText>Locked</TranslatedText></>}
                                                    </div>
                                                </div>

                                                <div className="task-progress">
                                                    <div className="progress-header">
                                                        <span><TranslatedText>Progress</TranslatedText></span>
                                                        <span>{getMilestoneProgress(selectedMilestone)}%</span>
                                                    </div>
                                                    <div className="progress-bar-lg">
                                                        <motion.div
                                                            className="progress-fill"
                                                            initial={{ width: 0 }}
                                                            animate={{ width: `${getMilestoneProgress(selectedMilestone)}%` }}
                                                            transition={{ duration: 0.5 }}
                                                        />
                                                    </div>
                                                </div>

                                                <div className="task-list">
                                                    <h3><TranslatedText>Tasks to Complete</TranslatedText></h3>
                                                    {selectedMilestone.tasks?.map((task, index) => (
                                                        <motion.div
                                                            key={task.id}
                                                            className={`task-item ${task.done ? 'done' : ''} ${selectedMilestone.status === 'upcoming' ? 'locked' : ''}`}
                                                            initial={{ opacity: 0, y: 10 }}
                                                            animate={{ opacity: 1, y: 0 }}
                                                            transition={{ delay: index * 0.05 }}
                                                            onClick={() => handleTaskClick(selectedMilestone, task)}
                                                        >
                                                            <div className={`checkbox ${task.done ? 'checked' : ''} ${selectedMilestone.status === 'upcoming' ? 'locked' : ''}`}>
                                                                {task.done && <CheckCircle size={18} />}
                                                                {selectedMilestone.status === 'upcoming' && !task.done && <Lock size={14} />}
                                                            </div>
                                                            <span className="task-title">{task.title}</span>
                                                            <ChevronRight size={16} className="task-arrow" />
                                                        </motion.div>
                                                    ))}
                                                </div>

                                                {selectedMilestone.status === 'upcoming' && (
                                                    <div className="locked-milestone-notice">
                                                        <Lock size={18} />
                                                        <span><TranslatedText>Complete previous milestones to unlock</TranslatedText></span>
                                                    </div>
                                                )}

                                                {selectedMilestone.status === 'completed' && (
                                                    <motion.div
                                                        className="completion-celebration"
                                                        initial={{ scale: 0 }}
                                                        animate={{ scale: 1 }}
                                                    >
                                                        <Award size={32} />
                                                        <span><TranslatedText>Milestone Completed!</TranslatedText></span>
                                                    </motion.div>
                                                )}

                                                <div className="deadline-info">
                                                    <Calendar size={18} />
                                                    <span><TranslatedText>Deadline</TranslatedText>: {new Date(selectedMilestone.deadline).toLocaleDateString('en-US', {
                                                        weekday: 'long',
                                                        year: 'numeric',
                                                        month: 'long',
                                                        day: 'numeric'
                                                    })}</span>
                                                </div>
                                            </motion.div>
                                        ) : (
                                            <div className="no-selection">
                                                <Map size={48} />
                                                <p><TranslatedText>Select a milestone to view tasks</TranslatedText></p>
                                            </div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>
                        </>
                    ) : (
                        /* Empty State - No Roadmap */
                        <motion.div
                            className="empty-state glass-card"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                        >
                            <Train size={64} />
                            <h2><TranslatedText>Start Your Learning Journey</TranslatedText></h2>
                            <p><TranslatedText>Select your dream career and we'll create a personalized learning roadmap for you with milestones from top providers like Google, Coursera, and more.</TranslatedText></p>
                            <button className="btn btn-primary btn-lg" onClick={() => setShowInterestModal(true)}>
                                <Sparkles size={20} />
                                <TranslatedText>Choose Your Career Path</TranslatedText>
                            </button>
                        </motion.div>
                    )}
                </div>
            </main>

            {/* Order Warning Popup */}
            <AnimatePresence>
                {showOrderWarning && (
                    <motion.div
                        className="toast-popup warning"
                        initial={{ opacity: 0, y: 50, x: '-50%' }}
                        animate={{ opacity: 1, y: 0, x: '-50%' }}
                        exit={{ opacity: 0, y: 50, x: '-50%' }}
                    >
                        <AlertTriangle size={24} />
                        <div>
                            <strong><TranslatedText>Please Complete in Order!</TranslatedText></strong>
                            <p><TranslatedText>Complete the current milestone first to maintain continuity in your learning journey.</TranslatedText></p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Encouragement Popup */}
            <AnimatePresence>
                {showEncouragement && currentEncouragement && (
                    <motion.div
                        className="encouragement-popup"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        onClick={() => setShowEncouragement(false)}
                    >
                        <motion.div
                            className="encouragement-content"
                            initial={{ y: 20 }}
                            animate={{ y: 0 }}
                        >
                            <div className="encouragement-icon">
                                {currentEncouragement.icon && <currentEncouragement.icon size={48} />}
                            </div>
                            <h2>{currentEncouragement.title}</h2>
                            <p>{currentEncouragement.message}</p>
                            <div className="confetti">
                                {[...Array(12)].map((_, i) => (
                                    <motion.div
                                        key={i}
                                        className="confetti-piece"
                                        initial={{ y: 0, x: 0, rotate: 0 }}
                                        animate={{
                                            y: [0, -100, 200],
                                            x: [(i % 2 === 0 ? -1 : 1) * (Math.random() * 100)],
                                            rotate: Math.random() * 360
                                        }}
                                        transition={{ duration: 1.5, ease: "easeOut" }}
                                        style={{
                                            left: `${10 + i * 7}%`,
                                            background: ['#ff6b35', '#4ade80', '#fbbf24', '#60a5fa', '#f472b6'][i % 5]
                                        }}
                                    />
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Milestone Complete Popup */}
            <AnimatePresence>
                {showMilestoneComplete && currentMilestoneMsg && (
                    <motion.div
                        className="milestone-complete-popup"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setShowMilestoneComplete(false)}
                    >
                        <motion.div
                            className="milestone-complete-content"
                            initial={{ scale: 0.5, y: 50 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.5, y: 50 }}
                        >
                            <motion.div
                                className="train-animation"
                                animate={{ x: [0, 100, 200] }}
                                transition={{ duration: 2, ease: "easeInOut" }}
                            >
                                <Train size={48} />
                            </motion.div>
                            <h2>{currentMilestoneMsg.title}</h2>
                            <p>{currentMilestoneMsg.message}</p>
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 1 }}
                            >
                                <Award size={64} className="award-icon" />
                            </motion.div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Career Selection Modal */}
            <AnimatePresence>
                {showInterestModal && (
                    <motion.div
                        className="modal-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setShowInterestModal(false)}
                    >
                        <motion.div
                            className="interest-modal glass-card"
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="modal-header">
                                <h2><Target size={22} /> <TranslatedText>Choose Your Career Path</TranslatedText></h2>
                                <button onClick={() => setShowInterestModal(false)}><X size={20} /></button>
                            </div>

                            <div className="modal-body">
                                <p className="modal-subtitle"><TranslatedText>Select the career you want to pursue</TranslatedText></p>

                                <div className="career-grid">
                                    {careerOptions.map(career => (
                                        <motion.button
                                            key={career}
                                            className={`career-chip ${selectedCareer === career ? 'selected' : ''}`}
                                            onClick={() => {
                                                setSelectedCareer(career);
                                                setCustomCareer('');
                                            }}
                                            whileTap={{ scale: 0.95 }}
                                        >
                                            {selectedCareer === career && <CheckCircle size={14} />}
                                            {career}
                                        </motion.button>
                                    ))}
                                </div>

                                <div className="custom-career">
                                    <input
                                        type="text"
                                        placeholder="Or enter a custom career..."
                                        value={customCareer}
                                        onChange={(e) => {
                                            setCustomCareer(e.target.value);
                                            setSelectedCareer('');
                                        }}
                                        onKeyPress={(e) => e.key === 'Enter' && generateRoadmap()}
                                    />
                                </div>

                                {(selectedCareer || customCareer) && (
                                    <div className="selected-preview">
                                        <span><TranslatedText>Selected</TranslatedText>:</span>
                                        <span className="selected-tag">
                                            <Target size={14} />
                                            {selectedCareer || customCareer}
                                        </span>
                                    </div>
                                )}

                                <button
                                    className="btn btn-primary btn-lg generate-btn"
                                    onClick={generateRoadmap}
                                    disabled={(!selectedCareer && !customCareer) || isLoading}
                                >
                                    {isLoading ? (
                                        <><RefreshCw size={18} className="spinning" /> <TranslatedText>Generating Roadmap...</TranslatedText></>
                                    ) : (
                                        <><Sparkles size={18} /> <TranslatedText>Generate Learning Roadmap</TranslatedText></>
                                    )}
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default LearningRoadmapPage;
