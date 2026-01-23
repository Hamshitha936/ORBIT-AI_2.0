import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Home, Map, TrendingUp, Target, User,
    Settings, LogOut, Sparkles, MessageSquare, BarChart3,
    GraduationCap, Briefcase, Award, HelpCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Sidebar.css';

const menuItems = [
    { id: 'home', label: 'Dashboard', icon: <Home size={20} />, path: '/dashboard' },
    { id: 'ai-chat', label: 'AI Career Chat', icon: <MessageSquare size={20} />, path: '/ai-chat' },
    { id: 'ai-result', label: 'AI Career Result', icon: <BarChart3 size={20} />, path: '/ai-result' },
    { id: 'roadmap', label: 'Career Roadmap', icon: <Map size={20} />, path: '/roadmap' },
    { id: 'trends', label: 'Market Trends', icon: <TrendingUp size={20} />, path: '/trends' },
    { id: 'skills', label: 'Skill Analysis', icon: <Sparkles size={20} />, path: '/skills' },
    { id: 'education', label: 'Higher Studies', icon: <GraduationCap size={20} />, path: '/education' },
    { id: 'jobs', label: 'Job Opportunities', icon: <Briefcase size={20} />, path: '/jobs' },
    { id: 'achievements', label: 'Achievements', icon: <Award size={20} />, path: '/achievements' },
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

    return (
        <>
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
                        {isOpen && <span className="nav-section-label">Navigation</span>}
                        <ul className="nav-list">
                            {menuItems.map((item) => (
                                <li key={item.id}>
                                    <Link
                                        to={item.path}
                                        className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                                        title={!isOpen ? item.label : ''}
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
                                                    {item.label}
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
                    {isOpen && <span className="nav-section-label">Account</span>}
                    <ul className="nav-list">
                        {bottomItems.map((item) => (
                            <li key={item.id}>
                                <Link
                                    to={item.path}
                                    className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                                    title={!isOpen ? item.label : ''}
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
                                                {item.label}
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
                                            Logout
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
                </div>
            </motion.aside>
        </>
    );
}

export default Sidebar;
