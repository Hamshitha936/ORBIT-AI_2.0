import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, UserPlus, LogIn, LayoutDashboard, LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import LanguageSelector from './LanguageSelector';
import TranslatedText from './TranslatedText';
import './Navbar.css';

function Navbar() {
    const location = useLocation();
    const navigate = useNavigate();
    const { isAuthenticated, profileCompleted, user, logout, isLoading } = useAuth();

    const isLandingPage = location.pathname === '/';
    const isDashboardPage = location.pathname.startsWith('/dashboard');
    const isAuthPage = ['/login', '/signup', '/academic-profile'].includes(location.pathname);

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    // Landing page - minimal navbar
    if (isLandingPage) {
        return (
            <motion.nav
                className="navbar navbar-minimal"
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
            >
                <div className="navbar-container">
                    <Link to="/" className="navbar-brand">
                        <img
                            src="/orbit-logo.png"
                            alt="ORBIT AI Logo"
                            className="brand-logo"
                        />
                        <span className="brand-text">
                            ORBIT <span className="gradient-text">AI</span>
                        </span>
                    </Link>

                    <div className="navbar-actions">
                        <LanguageSelector />
                        <Link to="/login" className="btn btn-outline btn-sm">
                            <LogIn size={16} />
                            <TranslatedText>Login</TranslatedText>
                        </Link>
                        <Link to="/signup" className="btn btn-primary btn-sm">
                            <UserPlus size={16} />
                            <TranslatedText>Sign Up</TranslatedText>
                        </Link>
                    </div>
                </div>
            </motion.nav>
        );
    }

    // Auth pages - hide navbar completely or show minimal
    if (isAuthPage && !isAuthenticated) {
        return null;
    }

    // Dashboard - no top navbar (sidebar handles navigation)
    if (isAuthenticated) {
        return null;
    }

    // Default - no navbar for non-authenticated non-landing pages
    return null;
}

export default Navbar;

