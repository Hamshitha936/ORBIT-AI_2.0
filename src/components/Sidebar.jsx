import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import {
    Home, Map, TrendingUp, Target, User,
    Settings, LogOut, Sparkles, MessageSquare, BarChart3,
    GraduationCap, Briefcase, Award, HelpCircle, FileText,
    Brain, School, CheckSquare, Mic, Users, LineChart, Menu, X,
    Volume2, VolumeX, Compass, ChevronDown, ChevronRight, Grip, Moon, Sun
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTTS } from '../context/TTSContext';
import { useTheme } from '../context/ThemeContext';
import LanguageSelector from './LanguageSelector';
import TranslatedText from './TranslatedText';
import './Sidebar.css';
import './Sidebar.css';

const topItems = [
    { id: 'learning-path', label: 'Learning Path', icon: <Compass size={20} className="text-orange-500" />, path: '/learning-path' },
    { id: 'home', label: 'Dashboard', icon: <Home size={20} />, path: '/dashboard' },
    { id: 'ai-chat', label: 'AI Career Chat', icon: <MessageSquare size={20} />, path: '/ai-chat' },
    { id: 'ai-result', label: 'AI Career Result', icon: <BarChart3 size={20} />, path: '/ai-result' },
    { id: 'career-quiz', label: 'Career Quiz', icon: <Brain size={20} />, path: '/career-quiz' },
    { id: 'skills-gap', label: 'Skills Gap Analysis', icon: <Sparkles size={20} />, path: '/skills-gap' },
    { id: 'market-trends', label: 'Market Trends', icon: <LineChart size={20} />, path: '/market-trends' },
    { id: 'skill-assessment', label: 'Skill Assessment', icon: <Target size={20} />, path: '/skill-assessment' },
    { id: 'learning-roadmap', label: 'Legacy Roadmap', icon: <Map size={20} />, path: '/learning-roadmap' },
    { id: 'courses', label: 'Courses', icon: <TrendingUp size={20} />, path: '/courses' },
    { id: 'education', label: 'Higher Studies', icon: <GraduationCap size={20} />, path: '/education' },
    { id: 'goal-tracker', label: 'Goal Tracker', icon: <CheckSquare size={20} />, path: '/goal-tracker' },
];

const moreTools = [
    { id: 'mock-interview', label: 'Mock Interview', icon: <Mic size={20} />, path: '/mock-interview' },
    { id: 'resume', label: 'Resume Analyzer', icon: <FileText size={20} />, path: '/resume-analyzer' },
    { id: 'mentors', label: 'Mentor Connect', icon: <Users size={20} />, path: '/mentors' },
    { id: 'college-predictor', label: 'College Predictor', icon: <School size={20} />, path: '/college-predictor' },
    { id: 'jobs', label: 'Job Opportunities', icon: <Briefcase size={20} />, path: '/jobs' },
];

const bottomItems = [
    { id: 'account', label: 'My Account', icon: <User size={20} />, path: '/account', isAccount: true },
    { id: 'settings', label: 'Settings', icon: <Settings size={20} />, path: '/settings', isAccount: true },
    { id: 'help', label: 'Help & Support', icon: <HelpCircle size={20} />, path: '/help', isAccount: true },
];

function Sidebar({ isOpen, setIsOpen }) {
    const location = useLocation();
    const { user, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const { isSpeaking, toggle: toggleTTS, isSupported } = useTTS();
    const [isMoreToolsOpen, setIsMoreToolsOpen] = useState(false);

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
                        <img
                            src="/orbit-logo.png"
                            alt="ORBIT AI"
                            style={{ width: 32, height: 32, borderRadius: '8px' }}
                        />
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

                {/* Main Navigation - Single Scrollable List */}
                <nav className="sidebar-nav">
                    <div className="nav-section">
                        <ul className="nav-list">
                            {topItems.map((item) => (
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

                            {/* Collapsible More Tools */}
                            <li>
                                <button 
                                    className="nav-item more-tools-btn"
                                    onClick={() => {
                                        if (!isOpen) setIsOpen(true);
                                        setIsMoreToolsOpen(!isMoreToolsOpen);
                                    }}
                                    title={!isOpen ? 'More Tools' : ''}
                                    style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'transparent', border: 'none', cursor: 'pointer', padding: '10px 12px', color: 'var(--text-muted)' }}
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <span className="nav-icon"><Grip size={20} /></span>
                                        <AnimatePresence>
                                            {isOpen && (
                                                <motion.span
                                                    className="nav-label"
                                                    initial={{ opacity: 0, x: -10 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    exit={{ opacity: 0, x: -10 }}
                                                    transition={{ duration: 0.2 }}
                                                >
                                                    <TranslatedText>More Tools</TranslatedText>
                                                </motion.span>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                    {isOpen && (
                                        isMoreToolsOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />
                                    )}
                                </button>
                            </li>

                            <AnimatePresence>
                                {isOpen && isMoreToolsOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        style={{ overflow: 'hidden' }}
                                    >
                                        {moreTools.map((item) => (
                                            <li key={item.id}>
                                                <Link
                                                    to={item.path}
                                                    className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                                                    onClick={handleNavClick}
                                                    style={{ paddingLeft: '44px' }}
                                                >
                                                    <span className="nav-icon">{item.icon}</span>
                                                    <span className="nav-label"><TranslatedText>{item.label}</TranslatedText></span>
                                                </Link>
                                            </li>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '12px 0' }} />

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
                            
                            {/* Logout Button */}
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
                    </div>
                </nav>

                {/* Bottom Section - Only User Info, Language & TTS */}
                <div className="sidebar-bottom">


                    {/* Theme Toggle Button */}
                    <div style={{ padding: '8px 12px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                        <button
                            className="nav-item theme-toggle-btn"
                            onClick={toggleTheme}
                            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                            style={{
                                width: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                padding: '10px 12px',
                                borderRadius: '8px',
                                border: 'none',
                                background: 'transparent',
                                color: 'var(--text-muted)',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease'
                            }}
                        >
                            <span className="nav-icon">
                                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                            </span>
                            <AnimatePresence>
                                {isOpen && (
                                    <motion.span
                                        className="nav-label"
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -10 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <TranslatedText>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</TranslatedText>
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </button>
                    </div>

                    {/* Language Selector */}
                    {isOpen && (
                        <div style={{ padding: '12px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                            <LanguageSelector />
                        </div>
                    )}

                    {/* TTS Button */}
                    {isSupported && (
                        <div style={{ padding: '8px 12px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                            <button
                                className={`nav-item tts-btn ${isSpeaking ? 'speaking' : ''}`}
                                onClick={toggleTTS}
                                title={isSpeaking ? 'Stop reading' : 'Read page aloud'}
                                style={{
                                    width: '100%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    padding: '10px 12px',
                                    borderRadius: '8px',
                                    border: 'none',
                                    background: isSpeaking ? 'rgba(255, 107, 53, 0.2)' : 'transparent',
                                    color: isSpeaking ? 'var(--orange-400)' : 'var(--text-muted)',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease'
                                }}
                            >
                                <span className="nav-icon">
                                    {isSpeaking ? <VolumeX size={20} /> : <Volume2 size={20} />}
                                </span>
                                <AnimatePresence>
                                    {isOpen && (
                                        <motion.span
                                            className="nav-label"
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -10 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <TranslatedText>{isSpeaking ? 'Stop Reading' : 'Read Page'}</TranslatedText>
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </button>
                        </div>
                    )}
                </div>
            </motion.aside>
        </>
    );
}

export default Sidebar;
