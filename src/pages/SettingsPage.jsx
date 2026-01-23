import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Settings, Bell, Moon, Sun, Globe, Lock, Shield,
    Eye, EyeOff, Volume2, VolumeX, Palette, Monitor
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import './SettingsPage.css';

function SettingsPage() {
    const { user } = useAuth();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [settings, setSettings] = useState({
        darkMode: true,
        notifications: true,
        emailAlerts: true,
        soundEnabled: false,
        language: 'English',
        profileVisibility: 'public',
        twoFactorAuth: false,
        marketUpdates: true,
        careerTips: true
    });

    const toggleSetting = (key) => {
        setSettings(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="settings-page">
            <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
            <div className={`page-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>
                <div className="container">
                    {/* Header */}
                    <motion.div
                        className="page-header"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <Settings size={32} />
                        <div>
                            <h1>Settings</h1>
                            <p>Customize your ORBIT AI experience</p>
                        </div>
                    </motion.div>

                    {/* Settings Grid */}
                    <div className="settings-grid">
                        {/* Appearance */}
                        <motion.div
                            className="settings-card glass-card"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                        >
                            <div className="card-header">
                                <Palette size={20} />
                                <h3>Appearance</h3>
                            </div>
                            <div className="settings-list">
                                <div className="setting-item">
                                    <div className="setting-info">
                                        <Moon size={18} />
                                        <div>
                                            <span className="setting-label">Dark Mode</span>
                                            <span className="setting-desc">Use dark theme</span>
                                        </div>
                                    </div>
                                    <button
                                        className={`toggle-btn ${settings.darkMode ? 'active' : ''}`}
                                        onClick={() => toggleSetting('darkMode')}
                                    >
                                        <div className="toggle-knob"></div>
                                    </button>
                                </div>
                                <div className="setting-item">
                                    <div className="setting-info">
                                        <Globe size={18} />
                                        <div>
                                            <span className="setting-label">Language</span>
                                            <span className="setting-desc">Select your language</span>
                                        </div>
                                    </div>
                                    <select
                                        value={settings.language}
                                        onChange={(e) => setSettings({ ...settings, language: e.target.value })}
                                    >
                                        <option>English</option>
                                        <option>Hindi</option>
                                        <option>Tamil</option>
                                    </select>
                                </div>
                            </div>
                        </motion.div>

                        {/* Notifications */}
                        <motion.div
                            className="settings-card glass-card"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <div className="card-header">
                                <Bell size={20} />
                                <h3>Notifications</h3>
                            </div>
                            <div className="settings-list">
                                <div className="setting-item">
                                    <div className="setting-info">
                                        <Bell size={18} />
                                        <div>
                                            <span className="setting-label">Push Notifications</span>
                                            <span className="setting-desc">Receive push notifications</span>
                                        </div>
                                    </div>
                                    <button
                                        className={`toggle-btn ${settings.notifications ? 'active' : ''}`}
                                        onClick={() => toggleSetting('notifications')}
                                    >
                                        <div className="toggle-knob"></div>
                                    </button>
                                </div>
                                <div className="setting-item">
                                    <div className="setting-info">
                                        {settings.soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
                                        <div>
                                            <span className="setting-label">Sound</span>
                                            <span className="setting-desc">Enable notification sounds</span>
                                        </div>
                                    </div>
                                    <button
                                        className={`toggle-btn ${settings.soundEnabled ? 'active' : ''}`}
                                        onClick={() => toggleSetting('soundEnabled')}
                                    >
                                        <div className="toggle-knob"></div>
                                    </button>
                                </div>
                                <div className="setting-item">
                                    <div className="setting-info">
                                        <Monitor size={18} />
                                        <div>
                                            <span className="setting-label">Market Updates</span>
                                            <span className="setting-desc">Get job market trend alerts</span>
                                        </div>
                                    </div>
                                    <button
                                        className={`toggle-btn ${settings.marketUpdates ? 'active' : ''}`}
                                        onClick={() => toggleSetting('marketUpdates')}
                                    >
                                        <div className="toggle-knob"></div>
                                    </button>
                                </div>
                                <div className="setting-item">
                                    <div className="setting-info">
                                        <Bell size={18} />
                                        <div>
                                            <span className="setting-label">Career Tips</span>
                                            <span className="setting-desc">Weekly career improvement tips</span>
                                        </div>
                                    </div>
                                    <button
                                        className={`toggle-btn ${settings.careerTips ? 'active' : ''}`}
                                        onClick={() => toggleSetting('careerTips')}
                                    >
                                        <div className="toggle-knob"></div>
                                    </button>
                                </div>
                            </div>
                        </motion.div>

                        {/* Privacy & Security */}
                        <motion.div
                            className="settings-card glass-card"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <div className="card-header">
                                <Shield size={20} />
                                <h3>Privacy & Security</h3>
                            </div>
                            <div className="settings-list">
                                <div className="setting-item">
                                    <div className="setting-info">
                                        {settings.profileVisibility === 'public' ? <Eye size={18} /> : <EyeOff size={18} />}
                                        <div>
                                            <span className="setting-label">Profile Visibility</span>
                                            <span className="setting-desc">Who can see your profile</span>
                                        </div>
                                    </div>
                                    <select
                                        value={settings.profileVisibility}
                                        onChange={(e) => setSettings({ ...settings, profileVisibility: e.target.value })}
                                    >
                                        <option value="public">Public</option>
                                        <option value="private">Private</option>
                                        <option value="connections">Connections Only</option>
                                    </select>
                                </div>
                                <div className="setting-item">
                                    <div className="setting-info">
                                        <Lock size={18} />
                                        <div>
                                            <span className="setting-label">Two-Factor Auth</span>
                                            <span className="setting-desc">Add extra security layer</span>
                                        </div>
                                    </div>
                                    <button
                                        className={`toggle-btn ${settings.twoFactorAuth ? 'active' : ''}`}
                                        onClick={() => toggleSetting('twoFactorAuth')}
                                    >
                                        <div className="toggle-knob"></div>
                                    </button>
                                </div>
                            </div>
                        </motion.div>

                        {/* Account Actions */}
                        <motion.div
                            className="settings-card glass-card"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                        >
                            <div className="card-header">
                                <Lock size={20} />
                                <h3>Account</h3>
                            </div>
                            <div className="account-actions">
                                <button className="btn btn-outline">Change Password</button>
                                <button className="btn btn-outline">Export Data</button>
                                <button className="btn btn-danger">Delete Account</button>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SettingsPage;
