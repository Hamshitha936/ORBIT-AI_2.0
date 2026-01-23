import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    User, Mail, GraduationCap, Target, MapPin, Calendar,
    Edit3, Save, X, Award, Briefcase, BookOpen
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import './MyAccountPage.css';

function MyAccountPage() {
    const { user } = useAuth();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [profile, setProfile] = useState({
        fullName: user?.full_name || '',
        email: user?.email || '',
        degree: user?.degree || 'B.Tech Computer Science',
        college: user?.college || '',
        graduationYear: user?.graduation_year || '2025',
        location: user?.location || 'India',
        careerGoal: user?.career_goal || 'Full Stack Developer',
        skills: user?.skills || ['JavaScript', 'React', 'Python'],
        experience: user?.experience || 'Fresher'
    });

    const handleSave = () => {
        // Save to backend would go here
        setIsEditing(false);
    };

    return (
        <div className="my-account-page">
            <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
            <div className={`page-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>
                <div className="container">
                    {/* Header */}
                    <motion.div
                        className="page-header"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div className="header-info">
                            <div className="avatar">
                                <User size={40} />
                            </div>
                            <div>
                                <h1>My Account</h1>
                                <p>Manage your profile and academic information</p>
                            </div>
                        </div>
                        <button
                            className={`btn ${isEditing ? 'btn-secondary' : 'btn-primary'}`}
                            onClick={() => isEditing ? setIsEditing(false) : setIsEditing(true)}
                        >
                            {isEditing ? <><X size={18} /> Cancel</> : <><Edit3 size={18} /> Edit Profile</>}
                        </button>
                    </motion.div>

                    {/* Profile Cards Grid */}
                    <div className="profile-grid">
                        {/* Personal Info Card */}
                        <motion.div
                            className="profile-card glass-card"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                        >
                            <div className="card-header">
                                <User size={20} />
                                <h3>Personal Information</h3>
                            </div>
                            <div className="card-content">
                                <div className="info-row">
                                    <label>Full Name</label>
                                    {isEditing ? (
                                        <input
                                            type="text"
                                            value={profile.fullName}
                                            onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                                        />
                                    ) : (
                                        <span>{profile.fullName || 'Not set'}</span>
                                    )}
                                </div>
                                <div className="info-row">
                                    <label>Email</label>
                                    <span className="email-display">
                                        <Mail size={14} />
                                        {profile.email || user?.email || 'Not set'}
                                    </span>
                                </div>
                                <div className="info-row">
                                    <label>Location</label>
                                    {isEditing ? (
                                        <input
                                            type="text"
                                            value={profile.location}
                                            onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                                        />
                                    ) : (
                                        <span><MapPin size={14} /> {profile.location || 'Not set'}</span>
                                    )}
                                </div>
                            </div>
                        </motion.div>

                        {/* Academic Info Card */}
                        <motion.div
                            className="profile-card glass-card"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <div className="card-header">
                                <GraduationCap size={20} />
                                <h3>Academic Profile</h3>
                            </div>
                            <div className="card-content">
                                <div className="info-row">
                                    <label>Degree</label>
                                    {isEditing ? (
                                        <select
                                            value={profile.degree}
                                            onChange={(e) => setProfile({ ...profile, degree: e.target.value })}
                                        >
                                            <option>B.Tech Computer Science</option>
                                            <option>B.Tech IT</option>
                                            <option>BCA</option>
                                            <option>MCA</option>
                                            <option>B.Sc Computer Science</option>
                                            <option>Other</option>
                                        </select>
                                    ) : (
                                        <span>{profile.degree}</span>
                                    )}
                                </div>
                                <div className="info-row">
                                    <label>College/University</label>
                                    {isEditing ? (
                                        <input
                                            type="text"
                                            value={profile.college}
                                            onChange={(e) => setProfile({ ...profile, college: e.target.value })}
                                            placeholder="Enter your college name"
                                        />
                                    ) : (
                                        <span>{profile.college || 'Not set'}</span>
                                    )}
                                </div>
                                <div className="info-row">
                                    <label>Graduation Year</label>
                                    {isEditing ? (
                                        <select
                                            value={profile.graduationYear}
                                            onChange={(e) => setProfile({ ...profile, graduationYear: e.target.value })}
                                        >
                                            <option>2024</option>
                                            <option>2025</option>
                                            <option>2026</option>
                                            <option>2027</option>
                                            <option>2028</option>
                                        </select>
                                    ) : (
                                        <span><Calendar size={14} /> {profile.graduationYear}</span>
                                    )}
                                </div>
                            </div>
                        </motion.div>

                        {/* Career Goals Card */}
                        <motion.div
                            className="profile-card glass-card"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <div className="card-header">
                                <Target size={20} />
                                <h3>Career Goals</h3>
                            </div>
                            <div className="card-content">
                                <div className="info-row">
                                    <label>Target Role</label>
                                    {isEditing ? (
                                        <select
                                            value={profile.careerGoal}
                                            onChange={(e) => setProfile({ ...profile, careerGoal: e.target.value })}
                                        >
                                            <option>Full Stack Developer</option>
                                            <option>Frontend Developer</option>
                                            <option>Backend Developer</option>
                                            <option>Data Scientist</option>
                                            <option>ML Engineer</option>
                                            <option>DevOps Engineer</option>
                                            <option>Product Manager</option>
                                        </select>
                                    ) : (
                                        <span className="goal-badge">{profile.careerGoal}</span>
                                    )}
                                </div>
                                <div className="info-row">
                                    <label>Experience Level</label>
                                    {isEditing ? (
                                        <select
                                            value={profile.experience}
                                            onChange={(e) => setProfile({ ...profile, experience: e.target.value })}
                                        >
                                            <option>Fresher</option>
                                            <option>0-1 Years</option>
                                            <option>1-3 Years</option>
                                            <option>3-5 Years</option>
                                            <option>5+ Years</option>
                                        </select>
                                    ) : (
                                        <span><Briefcase size={14} /> {profile.experience}</span>
                                    )}
                                </div>
                            </div>
                        </motion.div>

                        {/* Skills Card */}
                        <motion.div
                            className="profile-card glass-card"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                        >
                            <div className="card-header">
                                <Award size={20} />
                                <h3>Skills</h3>
                            </div>
                            <div className="card-content">
                                <div className="skills-container">
                                    {profile.skills.map((skill, index) => (
                                        <span key={index} className="skill-tag">{skill}</span>
                                    ))}
                                    {isEditing && (
                                        <button className="add-skill-btn">+ Add Skill</button>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Save Button */}
                    {isEditing && (
                        <motion.div
                            className="save-section"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <button className="btn btn-primary btn-lg" onClick={handleSave}>
                                <Save size={20} />
                                Save Changes
                            </button>
                        </motion.div>
                    )}

                    {/* Complete Profile CTA */}
                    {!user?.has_academic_profile && (
                        <motion.div
                            className="complete-profile-cta glass-card"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.5 }}
                        >
                            <div className="cta-content">
                                <BookOpen size={32} />
                                <div>
                                    <h3>Complete Your Academic Profile</h3>
                                    <p>Unlock personalized career roadmaps and AI-powered recommendations</p>
                                </div>
                            </div>
                            <a href="/academic-profile" className="btn btn-primary">
                                Complete Profile
                            </a>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default MyAccountPage;
