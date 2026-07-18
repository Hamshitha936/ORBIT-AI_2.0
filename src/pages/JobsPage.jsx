import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Briefcase, Search, Filter, Clock, MapPin, ExternalLink,
    Sparkles, X, Plus, RefreshCw, CheckCircle, Star, ArrowRight,
    Lock, Building, Users, Globe, TrendingUp, DollarSign, Calendar
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import './JobsPage.css';

const GEMINI_API_KEY = 'AIzaSyAt-RyZg6G7b65UtHmG0Jki-TXRteDJJrc';

const interestOptions = [
    'Software Developer', 'Data Scientist', 'Frontend Developer', 'Backend Developer',
    'Full Stack Developer', 'DevOps Engineer', 'Cloud Engineer', 'ML Engineer',
    'Data Analyst', 'Product Manager', 'UI/UX Designer', 'Mobile Developer',
    'Cybersecurity Analyst', 'QA Engineer', 'System Administrator', 'Database Admin',
    'AI Engineer', 'Blockchain Developer', 'Technical Writer', 'Business Analyst'
];

const experienceLevels = ['Fresher', '1-2 years', '3-5 years', '5-10 years', '10+ years'];
const jobTypes = ['Full-time', 'Part-time', 'Remote', 'Hybrid', 'Internship'];

const platforms = [
    { id: 'linkedin', name: 'LinkedIn', icon: '💼', color: '#0A66C2' },
    { id: 'naukri', name: 'Naukri', icon: '🔵', color: '#4A90D9' },
    { id: 'indeed', name: 'Indeed', icon: '🟣', color: '#2164F3' }
];

function JobsPage() {
    const { user, profileCompleted } = useAuth();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [showInterestModal, setShowInterestModal] = useState(false);
    const [selectedRoles, setSelectedRoles] = useState([]);
    const [selectedExperience, setSelectedExperience] = useState('');
    const [selectedJobType, setSelectedJobType] = useState('');
    const [location, setLocation] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [jobs, setJobs] = useState([]);
    const [filterPlatform, setFilterPlatform] = useState('all');

    // Load saved preferences
    useEffect(() => {
        const savedRoles = localStorage.getItem('jobRoles');
        if (savedRoles) setSelectedRoles(JSON.parse(savedRoles));
        const savedJobs = localStorage.getItem('recommendedJobs');
        if (savedJobs) setJobs(JSON.parse(savedJobs));
    }, []);

    // Toggle role selection
    const toggleRole = (role) => {
        setSelectedRoles(prev =>
            prev.includes(role)
                ? prev.filter(r => r !== role)
                : [...prev, role]
        );
    };

    // Get job recommendations
    const getJobRecommendations = async () => {
        if (selectedRoles.length === 0) return;

        setIsLoading(true);
        localStorage.setItem('jobRoles', JSON.stringify(selectedRoles));

        try {
            const prompt = `You are a job search expert. Based on the user's preferences, recommend the BEST job openings from LinkedIn, Naukri.com, and Indeed.

User Preferences:
- Roles: ${selectedRoles.join(', ')}
- Experience: ${selectedExperience || 'Any'}
- Job Type: ${selectedJobType || 'Any'}
- Location: ${location || 'India (Remote/Hybrid/On-site)'}

Provide exactly 12 job recommendations (4 from each platform) in JSON format (ONLY JSON, no markdown):
{
    "jobs": [
        {
            "title": "<job title>",
            "company": "<company name>",
            "platform": "linkedin|naukri|indeed",
            "location": "<city, country or Remote>",
            "type": "Full-time|Part-time|Remote|Hybrid|Contract",
            "experience": "<e.g. 2-4 years>",
            "salary": "<salary range or 'Not Disclosed'>",
            "skills": ["<skill1>", "<skill2>", "<skill3>"],
            "description": "<1-2 sentence job description>",
            "postedDate": "<e.g. 2 days ago, 1 week ago>",
            "url": "<job listing URL on the platform>"
        }
    ]
}

IMPORTANT: 
- Use realistic job data that reflects current market
- Include actual working URLs to search results on these platforms
- Mix of different companies (startups, MNCs, product companies)
- Varied locations and salary ranges
- Recent job postings preferred`;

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
                    setJobs(result.jobs || []);
                    localStorage.setItem('recommendedJobs', JSON.stringify(result.jobs || []));
                }
            }
        } catch (err) {
            console.error('Error getting job recommendations:', err);
        } finally {
            setIsLoading(false);
            setShowInterestModal(false);
        }
    };

    // Filter jobs
    const filteredJobs = jobs.filter(job => {
        if (filterPlatform !== 'all' && job.platform !== filterPlatform) return false;
        return true;
    });

    // Locked state - COMMENTED OUT FOR TESTING
    /*
    if (!profileCompleted) {
        return (
            <div className="jobs-page">
                <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
                <div className={`page-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>
                    <div className="container">
                        <motion.div className="locked-view glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                            <div className="locked-icon"><Lock size={48} /></div>
                            <h1>Job Opportunities Locked</h1>
                            <p>Complete your profile to get personalized job recommendations.</p>
                            <Link to="/academic-profile" className="btn btn-primary btn-lg">
                                Complete Profile <ArrowRight size={20} />
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </div>
        );
    }
    */

    return (
        <div className="jobs-page">
            <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
            <div className={`page-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>
                <div className="container">
                    {/* Header */}
                    <motion.div
                        className="page-header"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div className="header-content">
                            <div className="header-icon"><Briefcase size={28} /></div>
                            <div>
                                <h1>Job Opportunities</h1>
                                <p>Find jobs from LinkedIn, Naukri & Indeed</p>
                            </div>
                        </div>
                        <button className="btn btn-primary" onClick={() => setShowInterestModal(true)}>
                            <Search size={18} />
                            {jobs.length > 0 ? 'Update Preferences' : 'Find Jobs'}
                        </button>
                    </motion.div>

                    {/* Platform Cards */}
                    <div className="platforms-row">
                        {platforms.map(platform => (
                            <motion.div
                                key={platform.id}
                                className="platform-card glass-card"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                            >
                                <span className="platform-icon">{platform.icon}</span>
                                <span className="platform-name">{platform.name}</span>
                                <span className="platform-count">
                                    {jobs.filter(j => j.platform === platform.id).length} jobs
                                </span>
                            </motion.div>
                        ))}
                    </div>

                    {jobs.length > 0 ? (
                        <>
                            {/* Filters */}
                            <div className="filters-bar glass-card">
                                <div className="filter-group">
                                    <Filter size={16} />
                                    <span>Filter:</span>
                                </div>
                                <div className="filter-options">
                                    <select value={filterPlatform} onChange={(e) => setFilterPlatform(e.target.value)}>
                                        <option value="all">All Platforms</option>
                                        <option value="linkedin">LinkedIn</option>
                                        <option value="naukri">Naukri</option>
                                        <option value="indeed">Indeed</option>
                                    </select>
                                </div>
                                <span className="results-count">{filteredJobs.length} jobs found</span>
                            </div>

                            {/* Jobs Grid */}
                            <div className="jobs-grid">
                                {filteredJobs.map((job, index) => (
                                    <motion.div
                                        key={index}
                                        className="job-card glass-card"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        whileHover={{ y: -4 }}
                                    >
                                        <div className="job-header">
                                            <span className={`platform-badge ${job.platform}`}>
                                                {platforms.find(p => p.id === job.platform)?.icon} {job.platform}
                                            </span>
                                            <span className="posted-date">
                                                <Calendar size={12} /> {job.postedDate}
                                            </span>
                                        </div>

                                        <h3>{job.title}</h3>
                                        <p className="company">
                                            <Building size={14} /> {job.company}
                                        </p>

                                        <div className="job-meta">
                                            <span><MapPin size={14} /> {job.location}</span>
                                            <span><Clock size={14} /> {job.experience}</span>
                                        </div>

                                        <p className="description">{job.description}</p>

                                        <div className="job-skills">
                                            {job.skills?.slice(0, 4).map((skill, i) => (
                                                <span key={i} className="skill-tag">{skill}</span>
                                            ))}
                                        </div>

                                        <div className="job-footer">
                                            <div className="salary">
                                                <DollarSign size={14} />
                                                <span>{job.salary}</span>
                                            </div>
                                            <a
                                                href={job.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="apply-btn"
                                            >
                                                Apply Now <ExternalLink size={14} />
                                            </a>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </>
                    ) : (
                        <motion.div
                            className="empty-state glass-card"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                        >
                            <Briefcase size={48} />
                            <h2>Find Your Dream Job</h2>
                            <p>Tell us your preferences and we'll find the best opportunities from top job portals.</p>
                            <button className="btn btn-primary btn-lg" onClick={() => setShowInterestModal(true)}>
                                <Search size={20} />
                                Start Job Search
                            </button>
                        </motion.div>
                    )}
                </div>
            </div>

            {/* Job Preferences Modal */}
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
                            className="job-modal glass-card"
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="modal-header">
                                <h2><Briefcase size={22} /> Job Preferences</h2>
                                <button onClick={() => setShowInterestModal(false)}><X size={20} /></button>
                            </div>

                            <div className="modal-body">
                                <div className="form-section">
                                    <label>What roles are you looking for?</label>
                                    <div className="roles-grid">
                                        {interestOptions.map(role => (
                                            <motion.button
                                                key={role}
                                                className={`role-chip ${selectedRoles.includes(role) ? 'selected' : ''}`}
                                                onClick={() => toggleRole(role)}
                                                whileTap={{ scale: 0.95 }}
                                            >
                                                {selectedRoles.includes(role) && <CheckCircle size={14} />}
                                                {role}
                                            </motion.button>
                                        ))}
                                    </div>
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Experience Level</label>
                                        <select value={selectedExperience} onChange={(e) => setSelectedExperience(e.target.value)}>
                                            <option value="">Any Experience</option>
                                            {experienceLevels.map(exp => (
                                                <option key={exp} value={exp}>{exp}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label>Job Type</label>
                                        <select value={selectedJobType} onChange={(e) => setSelectedJobType(e.target.value)}>
                                            <option value="">Any Type</option>
                                            {jobTypes.map(type => (
                                                <option key={type} value={type}>{type}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Preferred Location</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Bangalore, Remote, Mumbai..."
                                        value={location}
                                        onChange={(e) => setLocation(e.target.value)}
                                    />
                                </div>

                                {selectedRoles.length > 0 && (
                                    <div className="selected-preview">
                                        <span>Selected Roles:</span>
                                        {selectedRoles.map(r => (
                                            <span key={r} className="selected-tag">
                                                {r}
                                                <X size={12} onClick={() => toggleRole(r)} />
                                            </span>
                                        ))}
                                    </div>
                                )}

                                <button
                                    className="btn btn-primary btn-lg find-jobs-btn"
                                    onClick={getJobRecommendations}
                                    disabled={selectedRoles.length === 0 || isLoading}
                                >
                                    {isLoading ? (
                                        <><RefreshCw size={18} className="spinning" /> Finding Jobs...</>
                                    ) : (
                                        <><Search size={18} /> Find {selectedRoles.length > 0 ? `${selectedRoles.length * 4}+` : ''} Jobs</>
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

export default JobsPage;
