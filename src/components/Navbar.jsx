import { Link, useLocation } from 'react-router-dom';
import { Home, UserPlus, LayoutDashboard, Lock } from 'lucide-react';
import { motion } from 'framer-motion';
import './Navbar.css';

function Navbar() {
    const location = useLocation();

    const navLinks = [
        { path: '/', label: 'Home', icon: <Home size={18} /> },
        { path: '/signup', label: 'Get Started', icon: <UserPlus size={18} /> },
        { path: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
        { path: '/limited-access', label: 'Preview', icon: <Lock size={18} /> },
    ];

    return (
        <motion.nav
            className="navbar"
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

                <div className="navbar-links">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                        >
                            {link.icon}
                            <span>{link.label}</span>
                        </Link>
                    ))}
                </div>

                <div className="navbar-actions">
                    <Link to="/signup" className="btn btn-primary btn-sm">
                        Start Journey
                    </Link>
                </div>
            </div>
        </motion.nav>
    );
}

export default Navbar;
