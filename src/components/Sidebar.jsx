import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Home, Map, TrendingUp, Target, User,
    Settings, LogOut, Sparkles, MessageSquare, BarChart3,
    GraduationCap, Briefcase, Award, HelpCircle, FileText,
    Brain, School, CheckSquare, Mic, Users, LineChart, Menu, X
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import LanguageSelector from './LanguageSelector';
import TranslatedText from './TranslatedText';
import './Sidebar.css';

const menuItems = [
    { id: 'home', label: 'Dashboard', icon: <Home size={20} />, path: '/dashboard' },
    { id: 'ai-chat', label: 'AI Career Chat', icon: <MessageSquare size={20} />, path: '/ai-chat' },
    { id: 'ai-result', label: 'AI Career Result', icon: <BarChart3 size={20} />, path: '/ai-result' },
    { id: 'resume', label: 'Resume Analyzer', icon: <FileText size={20} />, path: '/resume-analyzer' },
    { id: 'career-quiz', label: 'Career Quiz', icon: <Brain size={20} />, path: '/career-quiz' },
    { id: 'college-predictor', label: 'College Predictor', icon: <School size={20} />, path: '/college-predictor' },
    { id: 'goal-tracker', label: 'Goal Tracker', icon: <CheckSquare size={20} />, path: '/goal-tracker' },
    { id: 'mock-interview', label: 'Mock Interview', icon: <Mic size={20} />, path: '/mock-interview' },
    { id: 'skills-gap', label: 'Skills Gap', icon: <Sparkles size={20} />, path: '/skills-gap' },
    { id: 'mentors', label: 'Mentors', icon: <Users size={20} />, path: '/mentors' },
    { id: 'market-trends', label: 'Market Trends', icon: <LineChart size={20} />, path: '/market-trends' },
    { id: 'courses', label: 'Courses', icon: <TrendingUp size={20} />, path: '/courses' },
    { id: 'education', label: 'Higher Studies', icon: <GraduationCap size={20} />, path: '/education' },
    { id: 'jobs', label: 'Job Opportunities', icon: <Briefcase size={20} />, path: '/jobs' },
    { id: 'learning-roadmap', label: 'Learning Roadmap', icon: <Map size={20} />, path: '/learning-roadmap' },
];

const bottomItems = [
    { id: 'account', label: 'My Account', icon: <User size={20} />, path: '/account' },
    { id: 'settings', label: 'Settings', icon: <Settings size={20} />, path: '/settings' },
    { id: 'help', label: 'Help & Support', icon: <HelpCircle size={20} />, path: '/help' },
];

function Sidebar({ isOpen, setIsOpen }) {
    const location = useLocation();
    const { user, logout } = useAuth();

    const handleLogout = async () => {
        await logout();
        window.location.href = '/';
    };

    const handleNavClick = () => {
        // Close sidebar on mobile after clicking a nav item
        if (window.innerWidth <= 768) {
            setIsOpen(false);
        }
    };

    return (
        <>
            {/* Mobile Menu Button */}
            <button
                className={`mobile-menu-btn ${isOpen ? 'hidden' : ''}`}
                onClick={() => setIsOpen(true)}
            >
                <Menu size={24} />
            </button>

            {/* Mobile Overlay */}
            <div
                className={`sidebar-overlay ${isOpen ? 'visible' : ''}`}
                onClick={() => setIsOpen(false)}
            />

            {/* Sidebar - expands on hover */}
            <motion.aside
                className={`sidebar ${isOpen ? 'open' : 'collapsed'}`}
                initial={false}
                animate={{ width: isOpen ? 260 : 72 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                onMouseEnter={() => setIsOpen(true)}
                onMouseLeave={() => setIsOpen(false)}
            >

                {/* Logo */}
                <div className="sidebar-logo">
                    <div className="logo-icon">
                        <Target size={24} />
                    </div>
                    <AnimatePresence>
                        {isOpen && (
                            <motion.span
                                className="logo-text"
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -10 }}
                                transition={{ duration: 0.2 }}
                            >
                                ORBIT AI
                            </motion.span>
                        )}
                    </AnimatePresence>
                </div>

                {/* Main Navigation */}
                <nav className="sidebar-nav">
                    <div className="nav-section">
                        {isOpen && <span className="nav-section-label"><TranslatedText>Navigation</TranslatedText></span>}
                        <ul className="nav-list">
                            {menuItems.map((item) => (
                                <li key={item.id}>
                                    <Link
                                        to={item.path}
                                        className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                                        title={!isOpen ? item.label : ''}
                                        onClick={handleNavClick}
                                    >
                                        <span className="nav-icon">{item.icon}</span>
                                        <AnimatePresence>
                                            {isOpen && (
                                                <motion.span
                                                    className="nav-label"
                                                    initial={{ opacity: 0, x: -10 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    exit={{ opacity: 0, x: -10 }}
                                                    transition={{ duration: 0.2 }}
                                                >
                                                    <TranslatedText>{item.label}</TranslatedText>
                                                </motion.span>
                                            )}
                                        </AnimatePresence>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </nav>

                {/* Bottom Section */}
                <div className="sidebar-bottom">
                    {isOpen && <span className="nav-section-label"><TranslatedText>Account</TranslatedText></span>}
                    <ul className="nav-list">
                        {bottomItems.map((item) => (
                            <li key={item.id}>
                                <Link
                                    to={item.path}
                                    className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                                    title={!isOpen ? item.label : ''}
                                    onClick={handleNavClick}
                                >
                                    <span className="nav-icon">{item.icon}</span>
                                    <AnimatePresence>
                                        {isOpen && (
                                            <motion.span
                                                className="nav-label"
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -10 }}
                                                transition={{ duration: 0.2 }}
                                            >
                                                <TranslatedText>{item.label}</TranslatedText>
                                            </motion.span>
                                        )}
                                    </AnimatePresence>
                                </Link>
                            </li>
                        ))}
                        <li>
                            <button
                                className="nav-item logout-btn"
                                onClick={handleLogout}
                                title={!isOpen ? 'Logout' : ''}
                            >
                                <span className="nav-icon"><LogOut size={20} /></span>
                                <AnimatePresence>
                                    {isOpen && (
                                        <motion.span
                                            className="nav-label"
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -10 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <TranslatedText>Logout</TranslatedText>
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </button>
                        </li>
                    </ul>

                    {/* User Info */}
                    {isOpen && user && (
                        <motion.div
                            className="user-info"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.1 }}
                        >
                            <div className="user-avatar">
                                <User size={18} />
                            </div>
                            <div className="user-details">
                                <span className="user-name">{user.full_name || 'User'}</span>
                                <span className="user-email">{user.email}</span>
                            </div>
                        </motion.div>
                    )}

                    {/* Language Selector */}
                    {isOpen && (
                        <div style={{ padding: '12px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                            <LanguageSelector />
                        </div>
                    )}
                </div>
            </motion.aside>
        </>
    );
}

export default Sidebar;
