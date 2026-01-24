import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Settings, Bell, Moon, Sun, Globe, Lock, Shield,
    Eye, EyeOff, Volume2, VolumeX, Palette, Monitor
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import TranslatedText from '../components/TranslatedText';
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
                            <h1><TranslatedText>Settings</TranslatedText></h1>
                            <p><TranslatedText>Customize your ORBIT AI experience</TranslatedText></p>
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
                                <h3><TranslatedText>Appearance</TranslatedText></h3>
                            </div>
                            <div className="settings-list">
                                <div className="setting-item">
                                    <div className="setting-info">
                                        <Moon size={18} />
                                        <div>
                                            <span className="setting-label"><TranslatedText>Dark Mode</TranslatedText></span>
                                            <span className="setting-desc"><TranslatedText>Use dark theme</TranslatedText></span>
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
                                            <span className="setting-label"><TranslatedText>Language</TranslatedText></span>
                                            <span className="setting-desc"><TranslatedText>Select your language</TranslatedText></span>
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
                                <h3><TranslatedText>Notifications</TranslatedText></h3>
                            </div>
                            <div className="settings-list">
                                <div className="setting-item">
                                    <div className="setting-info">
                                        <Bell size={18} />
                                        <div>
                                            <span className="setting-label"><TranslatedText>Push Notifications</TranslatedText></span>
                                            <span className="setting-desc"><TranslatedText>Receive push notifications</TranslatedText></span>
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
                                            <span className="setting-label"><TranslatedText>Sound</TranslatedText></span>
                                            <span className="setting-desc"><TranslatedText>Enable notification sounds</TranslatedText></span>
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
                                            <span className="setting-label"><TranslatedText>Market Updates</TranslatedText></span>
                                            <span className="setting-desc"><TranslatedText>Get job market trend alerts</TranslatedText></span>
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
                                            <span className="setting-label"><TranslatedText>Career Tips</TranslatedText></span>
                                            <span className="setting-desc"><TranslatedText>Weekly career improvement tips</TranslatedText></span>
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
                                <h3><TranslatedText>Privacy & Security</TranslatedText></h3>
                            </div>
                            <div className="settings-list">
                                <div className="setting-item">
                                    <div className="setting-info">
                                        {settings.profileVisibility === 'public' ? <Eye size={18} /> : <EyeOff size={18} />}
                                        <div>
                                            <span className="setting-label"><TranslatedText>Profile Visibility</TranslatedText></span>
                                            <span className="setting-desc"><TranslatedText>Who can see your profile</TranslatedText></span>
                                        </div>
                                    </div>
                                    <select
                                        value={settings.profileVisibility}
                                        onChange={(e) => setSettings({ ...settings, profileVisibility: e.target.value })}
                                    >
                                        <option value="public"><TranslatedText>Public</TranslatedText></option>
                                        <option value="private"><TranslatedText>Private</TranslatedText></option>
                                        <option value="connections"><TranslatedText>Connections Only</TranslatedText></option>
                                    </select>
                                </div>
                                <div className="setting-item">
                                    <div className="setting-info">
                                        <Lock size={18} />
                                        <div>
                                            <span className="setting-label"><TranslatedText>Two-Factor Auth</TranslatedText></span>
                                            <span className="setting-desc"><TranslatedText>Add extra security layer</TranslatedText></span>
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
                                <h3><TranslatedText>Account</TranslatedText></h3>
                            </div>
                            <div className="account-actions">
                                <button className="btn btn-outline"><TranslatedText>Change Password</TranslatedText></button>
                                <button className="btn btn-outline"><TranslatedText>Export Data</TranslatedText></button>
                                <button className="btn btn-danger"><TranslatedText>Delete Account</TranslatedText></button>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SettingsPage;
