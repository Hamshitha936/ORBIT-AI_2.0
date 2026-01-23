import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, UserPlus, LogIn, LayoutDashboard, LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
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
                        <Link to="/login" className="btn btn-outline btn-sm">
                            <LogIn size={16} />
                            Login
                        </Link>
                        <Link to="/signup" className="btn btn-primary btn-sm">
                            <UserPlus size={16} />
                            Sign Up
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

    // Dashboard navbar for authenticated users
    if (isAuthenticated) {
        return (
            <motion.nav
                className="navbar navbar-dashboard"
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
            >
                <div className="navbar-container">
                    <Link to={profileCompleted ? '/dashboard/full' : '/dashboard/general'} className="navbar-brand">
                        <img
                            src="/orbit-logo.png"
                            alt="ORBIT AI Logo"
                            className="brand-logo"
                        />
                        <span className="brand-text">
                            ORBIT <span className="gradient-text">AI</span>
                        </span>
                    </Link>

                    <div className="navbar-links">
                        <Link
                            to={profileCompleted ? '/dashboard/full' : '/dashboard/general'}
                            className={`nav-link ${isDashboardPage ? 'active' : ''}`}
                        >
                            <LayoutDashboard size={18} />
                            <span>Dashboard</span>
                        </Link>
                    </div>

                    <div className="navbar-actions">
                        <div className="user-info">
                            <User size={16} />
                            <span>{user?.email?.split('@')[0] || 'User'}</span>
                        </div>
                        <button onClick={handleLogout} className="btn btn-outline btn-sm">
                            <LogOut size={16} />
                            Logout
                        </button>
                    </div>
                </div>
            </motion.nav>
        );
    }

    // Default - no navbar for non-authenticated non-landing pages
    return null;
}

export default Navbar;
