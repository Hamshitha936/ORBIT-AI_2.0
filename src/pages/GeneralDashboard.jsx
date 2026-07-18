import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Lock, TrendingUp, Rocket, Building, GraduationCap, Map,
    ArrowRight, Sparkles, Eye, AlertCircle, User, X, DollarSign,
    Briefcase, BookOpen, BarChart3, Globe, Users, Zap, Target,
    Plus, ChevronDown, RefreshCw, CheckCircle, MapPin, Clock, Award
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import TranslatedText from '../components/TranslatedText';
import './GeneralDashboard.css';

// Gemini API key
const GEMINI_API_KEY = 'AIzaSyAt-RyZg6G7b65UtHmG0Jki-TXRteDJJrc';

// Enhanced career domain data with detailed information
const generalTrends = [
    {
        id: 'ai-ml',
        title: 'AI & Machine Learning',
        status: 'Booming',
        description: 'Highest growth sector globally',
        icon: <Sparkles size={20} />,
        details: {
            overview: 'Artificial Intelligence and Machine Learning are transforming every industry. From healthcare to finance, AI/ML skills are the most sought-after in the tech industry.',
            salaryRange: { min: 95000, max: 250000, currency: 'USD' },
            growthRate: 35,
            jobOpenings: '425K+',
            topSkills: ['Python', 'TensorFlow', 'PyTorch', 'Deep Learning', 'NLP', 'Computer Vision'],
            topCompanies: ['Google', 'OpenAI', 'Meta', 'Microsoft', 'Amazon'],
            jobRoles: ['ML Engineer', 'Data Scientist', 'AI Researcher', 'NLP Engineer'],
            demandByRegion: [
                { region: 'North America', percentage: 42 },
                { region: 'Europe', percentage: 28 },
                { region: 'Asia Pacific', percentage: 22 },
                { region: 'Others', percentage: 8 }
            ],
            yearlyGrowth: [
                { year: '2021', growth: 18 },
                { year: '2022', growth: 24 },
                { year: '2023', growth: 28 },
                { year: '2024', growth: 32 },
                { year: '2025', growth: 35 }
            ]
        }
    },
    {
        id: 'cloud',
        title: 'Cloud Computing',
        status: 'High Demand',
        description: 'Enterprise adoption accelerating',
        icon: <Rocket size={20} />,
        details: {
            overview: 'Cloud computing continues to be the backbone of digital transformation. Companies are rapidly migrating to cloud infrastructure, creating massive demand for cloud professionals.',
            salaryRange: { min: 85000, max: 200000, currency: 'USD' },
            growthRate: 28,
            jobOpenings: '380K+',
            topSkills: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Docker', 'Terraform'],
            topCompanies: ['Amazon', 'Microsoft', 'Google', 'IBM', 'Salesforce'],
            jobRoles: ['Cloud Architect', 'DevOps Engineer', 'SRE', 'Cloud Security Engineer'],
            demandByRegion: [
                { region: 'North America', percentage: 38 },
                { region: 'Europe', percentage: 30 },
                { region: 'Asia Pacific', percentage: 24 },
                { region: 'Others', percentage: 8 }
            ],
            yearlyGrowth: [
                { year: '2021', growth: 15 },
                { year: '2022', growth: 20 },
                { year: '2023', growth: 23 },
                { year: '2024', growth: 26 },
                { year: '2025', growth: 28 }
            ]
        }
    },
    {
        id: 'cybersecurity',
        title: 'Cybersecurity',
        status: 'Critical',
        description: 'Talent shortage worldwide',
        icon: <Lock size={20} />,
        details: {
            overview: 'With increasing cyber threats, cybersecurity professionals are in critical demand. There is a global shortage of 3.5 million cybersecurity professionals.',
            salaryRange: { min: 80000, max: 220000, currency: 'USD' },
            growthRate: 32,
            jobOpenings: '350K+',
            topSkills: ['Penetration Testing', 'SIEM', 'Network Security', 'Ethical Hacking', 'Cryptography', 'Incident Response'],
            topCompanies: ['CrowdStrike', 'Palo Alto Networks', 'Cisco', 'Fortinet', 'Splunk'],
            jobRoles: ['Security Analyst', 'Penetration Tester', 'CISO', 'Security Engineer'],
            demandByRegion: [
                { region: 'North America', percentage: 45 },
                { region: 'Europe', percentage: 25 },
                { region: 'Asia Pacific', percentage: 20 },
                { region: 'Others', percentage: 10 }
            ],
            yearlyGrowth: [
                { year: '2021', growth: 20 },
                { year: '2022', growth: 25 },
                { year: '2023', growth: 28 },
                { year: '2024', growth: 30 },
                { year: '2025', growth: 32 }
            ]
        }
    },
    {
        id: 'data-science',
        title: 'Data Science',
        status: 'Growing',
        description: 'Cross-industry applications',
        icon: <TrendingUp size={20} />,
        details: {
            overview: 'Data Science combines statistics, programming, and domain expertise to extract insights from data. It remains one of the most versatile and in-demand career paths.',
            salaryRange: { min: 75000, max: 180000, currency: 'USD' },
            growthRate: 22,
            jobOpenings: '290K+',
            topSkills: ['Python', 'SQL', 'Statistics', 'Machine Learning', 'Data Visualization', 'Big Data'],
            topCompanies: ['Netflix', 'Airbnb', 'Uber', 'LinkedIn', 'Spotify'],
            jobRoles: ['Data Scientist', 'Data Analyst', 'Business Intelligence Analyst', 'Data Engineer'],
            demandByRegion: [
                { region: 'North America', percentage: 40 },
                { region: 'Europe', percentage: 28 },
                { region: 'Asia Pacific', percentage: 22 },
                { region: 'Others', percentage: 10 }
            ],
            yearlyGrowth: [
                { year: '2021', growth: 12 },
                { year: '2022', growth: 15 },
                { year: '2023', growth: 18 },
                { year: '2024', growth: 20 },
                { year: '2025', growth: 22 }
            ]
        }
    }
];

const higherStudiesOptions = [
    { id: 'ms-cs', name: 'MS in Computer Science', location: 'USA/Canada', roi: 'High', icon: <BookOpen size={20} /> },
    { id: 'mba-tech', name: 'MBA in Tech Management', location: 'Global', roi: 'High', icon: <Briefcase size={20} /> },
    { id: 'mtech-ai', name: 'M.Tech in AI/ML', location: 'India', roi: 'Medium', icon: <Sparkles size={20} /> },
    { id: 'pg-ds', name: 'PG Diploma in Data Science', location: 'Online', roi: 'Medium', icon: <BarChart3 size={20} /> }
];

const countries = ['USA', 'Canada', 'UK', 'Germany', 'Australia', 'India', 'Singapore', 'Netherlands', 'Ireland', 'France'];
const courseTypes = ['Masters (MS/MSc)', 'MBA', 'M.Tech', 'PhD', 'PG Diploma', 'Professional Certificate'];

function GeneralDashboard() {
    const { user, profileCompleted } = useAuth();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [selectedTrend, setSelectedTrend] = useState(null);

    // Higher Studies States
    const [showStudiesPopup, setShowStudiesPopup] = useState(false);
    const [selectedStudy, setSelectedStudy] = useState(null);
    const [trackedCourses, setTrackedCourses] = useState([]);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [studyAnalysis, setStudyAnalysis] = useState(null);
    const [formData, setFormData] = useState({
        country: '',
        courseType: '',
        field: '',
        budget: '',
        timeline: ''
    });

    const handleTrendClick = (trend) => {
        setSelectedTrend(trend);
    };

    const closeModal = () => {
        setSelectedTrend(null);
    };

    // Handle study card click
    const handleStudyClick = (study) => {
        setSelectedStudy(study);
        setShowStudiesPopup(true);
        setStudyAnalysis(null);
        setFormData({
            country: study.location === 'USA/Canada' ? 'USA' : study.location === 'India' ? 'India' : '',
            courseType: study.name.includes('MS') ? 'Masters (MS/MSc)' : study.name.includes('MBA') ? 'MBA' : study.name.includes('M.Tech') ? 'M.Tech' : 'PG Diploma',
            field: study.name,
            budget: '',
            timeline: ''
        });
    };

    // Handle add new course
    const handleAddCourse = () => {
        setSelectedStudy(null);
        setShowStudiesPopup(true);
        setStudyAnalysis(null);
        setFormData({
            country: '',
            courseType: '',
            field: '',
            budget: '',
            timeline: ''
        });
    };

    // Close studies popup
    const closeStudiesPopup = () => {
        setShowStudiesPopup(false);
        setSelectedStudy(null);
        setStudyAnalysis(null);
    };

    // Analyze with AI
    const analyzeStudyPath = async () => {
        if (!formData.country || !formData.courseType || !formData.field) {
            return;
        }

        setIsAnalyzing(true);

        try {
            const prompt = `You are an expert education counselor. Analyze this higher studies plan and provide comprehensive guidance.

Student's Choice:
- Country: ${formData.country}
- Course Type: ${formData.courseType}
- Field/Program: ${formData.field}
- Budget: ${formData.budget || 'Not specified'}
- Timeline: ${formData.timeline || 'Not specified'}

Provide a JSON response (ONLY JSON, no markdown) with:
{
    "summary": "<2-3 sentence overview>",
    "topUniversities": ["<5 best universities for this>"],
    "estimatedCost": {"tuition": "<range>", "living": "<range>", "total": "<range>"},
    "duration": "<typical duration>",
    "requirements": ["<list of typical requirements>"],
    "careerProspects": ["<job roles after graduation>"],
    "averageSalary": "<salary range after graduation>",
    "scholarships": ["<scholarship opportunities>"],
    "applicationTimeline": "<when to apply>",
    "tips": ["<3-4 actionable tips>"],
    "alternatives": ["<2-3 alternative programs to consider>"]
}`;

            const response = await fetch(
                `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        contents: [{ parts: [{ text: prompt }] }],
                        generationConfig: { temperature: 0.7, maxOutputTokens: 2048 }
                    })
                }
            );

            const data = await response.json();
            const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

            if (text) {
                const jsonMatch = text.match(/\{[\s\S]*\}/);
                if (jsonMatch) {
                    const result = JSON.parse(jsonMatch[0]);
                    setStudyAnalysis(result);

                    // Add to tracked courses
                    const newCourse = {
                        id: Date.now(),
                        ...formData,
                        analysis: result
                    };
                    setTrackedCourses(prev => [...prev.slice(0, 2), newCourse]); // Max 3 courses
                }
            }
        } catch (err) {
            console.error('Analysis error:', err);
        } finally {
            setIsAnalyzing(false);
        }
    };

    // Format salary to readable format
    const formatSalary = (amount) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            maximumFractionDigits: 0
        }).format(amount);
    };

    return (
        <div className="general-dashboard">
            <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
            <div className={`dashboard-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>
                <div className="container">
                    {/* Profile Incomplete Banner - only show if profile not completed */}
                    {!profileCompleted && (
                        <motion.div
                            className="profile-banner"
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <div className="banner-content">
                                <AlertCircle size={24} />
                                <div>
                                    <h3>Complete Your Profile</h3>
                                    <p>Unlock personalized career navigation by completing your academic profile.</p>
                                </div>
                            </div>
                            <Link to="/academic-profile" className="btn btn-primary">
                                Complete Profile
                                <ArrowRight size={18} />
                            </Link>
                        </motion.div>
                    )}

                    {/* Header */}
                    <div className="page-header">
                        <div className="welcome-section">
                            <User size={24} />
                            <div>
                                <h1><TranslatedText>Welcome</TranslatedText>{user?.full_name ? `, ${user.full_name}` : ''}!</h1>
                                <p>{profileCompleted
                                    ? <TranslatedText>Your personalized career navigation is active.</TranslatedText>
                                    : <TranslatedText>Explore general career trends while you complete your profile.</TranslatedText>}</p>
                            </div>
                        </div>
                        {!profileCompleted && (
                            <span className="simulated-badge">
                                <Eye size={12} />
                                <TranslatedText>Limited Access</TranslatedText>
                            </span>
                        )}
                        {profileCompleted && (
                            <span className="full-access-badge">
                                <Sparkles size={12} />
                                <TranslatedText>Full Access</TranslatedText>
                            </span>
                        )}
                    </div>

                    {/* General Trends */}
                    <section className="trends-section">
                        <div className="section-header">
                            <h2>
                                <TrendingUp size={24} />
                                <TranslatedText>Booming Career Domains</TranslatedText>
                            </h2>
                            <span className="public-badge"><TranslatedText>Public Data</TranslatedText></span>
                        </div>

                        <div className="trends-grid">
                            {generalTrends.map((trend, index) => (
                                <motion.div
                                    key={trend.title}
                                    className="trend-card glass-card clickable"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    whileHover={{ scale: 1.02, y: -4 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => handleTrendClick(trend)}
                                >
                                    <div className="trend-icon">{trend.icon}</div>
                                    <div className="trend-content">
                                        <h3>{trend.title}</h3>
                                        <span className={`status-badge ${trend.status.toLowerCase().replace(' ', '-')}`}>
                                            {trend.status}
                                        </span>
                                        <p>{trend.description}</p>
                                    </div>
                                    <div className="click-hint">
                                        <Eye size={14} />
                                        <span><TranslatedText>Click for details</TranslatedText></span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </section>

                    {/* Career Domain Detail Modal */}
                    <AnimatePresence>
                        {selectedTrend && (
                            <motion.div
                                className="domain-modal-overlay"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={closeModal}
                            >
                                <motion.div
                                    className="domain-modal glass-card"
                                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    {/* Modal Header */}
                                    <div className="modal-header">
                                        <div className="modal-title">
                                            <div className="modal-icon">{selectedTrend.icon}</div>
                                            <div>
                                                <h2>{selectedTrend.title}</h2>
                                                <span className={`status-badge large ${selectedTrend.status.toLowerCase().replace(' ', '-')}`}>
                                                    {selectedTrend.status}
                                                </span>
                                            </div>
                                        </div>
                                        <button className="close-btn" onClick={closeModal}>
                                            <X size={24} />
                                        </button>
                                    </div>

                                    {/* Modal Body */}
                                    <div className="modal-body">
                                        {/* Overview */}
                                        <div className="modal-section overview-section">
                                            <p>{selectedTrend.details.overview}</p>
                                        </div>

                                        {/* Key Stats Grid */}
                                        <div className="stats-grid">
                                            <div className="stat-card">
                                                <div className="stat-icon salary">
                                                    <DollarSign size={20} />
                                                </div>
                                                <div className="stat-content">
                                                    <span className="stat-label">Salary Range</span>
                                                    <span className="stat-value">
                                                        {formatSalary(selectedTrend.details.salaryRange.min)} - {formatSalary(selectedTrend.details.salaryRange.max)}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="stat-card">
                                                <div className="stat-icon growth">
                                                    <TrendingUp size={20} />
                                                </div>
                                                <div className="stat-content">
                                                    <span className="stat-label">Growth Rate</span>
                                                    <span className="stat-value">{selectedTrend.details.growthRate}% YoY</span>
                                                </div>
                                            </div>
                                            <div className="stat-card">
                                                <div className="stat-icon jobs">
                                                    <Briefcase size={20} />
                                                </div>
                                                <div className="stat-content">
                                                    <span className="stat-label">Job Openings</span>
                                                    <span className="stat-value">{selectedTrend.details.jobOpenings}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Charts Section */}
                                        <div className="charts-section">
                                            {/* Growth Chart */}
                                            <div className="chart-card">
                                                <h4>
                                                    <BarChart3 size={18} />
                                                    Year-over-Year Growth
                                                </h4>
                                                <div className="bar-chart">
                                                    {selectedTrend.details.yearlyGrowth.map((item, index) => (
                                                        <motion.div
                                                            key={item.year}
                                                            className="bar-container"
                                                            initial={{ opacity: 0, y: 20 }}
                                                            animate={{ opacity: 1, y: 0 }}
                                                            transition={{ delay: index * 0.1 }}
                                                        >
                                                            <div className="bar-wrapper">
                                                                <motion.div
                                                                    className="bar"
                                                                    initial={{ height: 0 }}
                                                                    animate={{ height: `${(item.growth / 40) * 100}%` }}
                                                                    transition={{ delay: 0.3 + index * 0.1, duration: 0.5, ease: "easeOut" }}
                                                                />
                                                                <span className="bar-value">{item.growth}%</span>
                                                            </div>
                                                            <span className="bar-label">{item.year}</span>
                                                        </motion.div>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Regional Demand */}
                                            <div className="chart-card">
                                                <h4>
                                                    <Globe size={18} />
                                                    Demand by Region
                                                </h4>
                                                <div className="region-bars">
                                                    {selectedTrend.details.demandByRegion.map((item, index) => (
                                                        <motion.div
                                                            key={item.region}
                                                            className="region-bar-item"
                                                            initial={{ opacity: 0, x: -20 }}
                                                            animate={{ opacity: 1, x: 0 }}
                                                            transition={{ delay: 0.3 + index * 0.1 }}
                                                        >
                                                            <div className="region-info">
                                                                <span className="region-name">{item.region}</span>
                                                                <span className="region-value">{item.percentage}%</span>
                                                            </div>
                                                            <div className="region-bar-bg">
                                                                <motion.div
                                                                    className="region-bar-fill"
                                                                    initial={{ width: 0 }}
                                                                    animate={{ width: `${item.percentage}%` }}
                                                                    transition={{ delay: 0.5 + index * 0.1, duration: 0.6, ease: "easeOut" }}
                                                                />
                                                            </div>
                                                        </motion.div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Skills & Roles Section */}
                                        <div className="info-grid">
                                            {/* Top Skills */}
                                            <div className="info-card">
                                                <h4>
                                                    <Zap size={18} />
                                                    Top Skills Required
                                                </h4>
                                                <div className="tags-container">
                                                    {selectedTrend.details.topSkills.map((skill, index) => (
                                                        <motion.span
                                                            key={skill}
                                                            className="skill-tag"
                                                            initial={{ opacity: 0, scale: 0.8 }}
                                                            animate={{ opacity: 1, scale: 1 }}
                                                            transition={{ delay: 0.4 + index * 0.05 }}
                                                        >
                                                            {skill}
                                                        </motion.span>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Job Roles */}
                                            <div className="info-card">
                                                <h4>
                                                    <Target size={18} />
                                                    Popular Job Roles
                                                </h4>
                                                <div className="roles-list">
                                                    {selectedTrend.details.jobRoles.map((role, index) => (
                                                        <motion.div
                                                            key={role}
                                                            className="role-item"
                                                            initial={{ opacity: 0, x: -10 }}
                                                            animate={{ opacity: 1, x: 0 }}
                                                            transition={{ delay: 0.4 + index * 0.1 }}
                                                        >
                                                            <ArrowRight size={14} />
                                                            <span>{role}</span>
                                                        </motion.div>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Top Companies */}
                                            <div className="info-card">
                                                <h4>
                                                    <Building size={18} />
                                                    <TranslatedText>Top Hiring Companies</TranslatedText>
                                                </h4>
                                                <div className="companies-list">
                                                    {selectedTrend.details.topCompanies.map((company, index) => (
                                                        <motion.span
                                                            key={company}
                                                            className="company-tag"
                                                            initial={{ opacity: 0, scale: 0.8 }}
                                                            animate={{ opacity: 1, scale: 1 }}
                                                            transition={{ delay: 0.4 + index * 0.05 }}
                                                        >
                                                            {company}
                                                        </motion.span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Higher Studies Overview */}
                    <section className="studies-section">
                        <div className="section-header">
                            <h2>
                                <GraduationCap size={24} />
                                <TranslatedText>Higher Studies Overview</TranslatedText>
                            </h2>
                            <div className="section-actions">
                                {trackedCourses.length > 0 && (
                                    <span className="tracked-count">{trackedCourses.length} <TranslatedText>tracked</TranslatedText></span>
                                )}
                                <button className="add-course-btn" onClick={() => navigate('/education')}>
                                    <Plus size={16} />
                                    <TranslatedText>Add Course</TranslatedText>
                                </button>
                            </div>
                        </div>

                        <div className="studies-grid">
                            {higherStudiesOptions.map((option, index) => (
                                <motion.div
                                    key={option.id}
                                    className="study-card glass-card clickable"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 + index * 0.1 }}
                                    whileHover={{ scale: 1.02, y: -4 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => navigate('/education')}
                                >
                                    <div className="study-icon">{option.icon}</div>
                                    <h4>{option.name}</h4>
                                    <div className="study-meta">
                                        <span className="location">{option.location}</span>
                                        <span className={`roi roi-${option.roi.toLowerCase()}`}>ROI: {option.roi}</span>
                                    </div>
                                    <div className="click-hint">
                                        <Eye size={12} />
                                        <span><TranslatedText>Click to explore</TranslatedText></span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </section>

                    {/* Higher Studies Popup Modal */}
                    <AnimatePresence>
                        {showStudiesPopup && (
                            <motion.div
                                className="studies-popup-overlay"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={closeStudiesPopup}
                            >
                                <motion.div
                                    className="studies-popup glass-card"
                                    initial={{ opacity: 0, scale: 0.9, y: 30 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9, y: 30 }}
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    {/* Popup Header */}
                                    <div className="popup-header">
                                        <div className="popup-title">
                                            <GraduationCap size={24} />
                                            <div>
                                                <h2>{selectedStudy ? <TranslatedText>Explore This Path</TranslatedText> : <TranslatedText>Add New Course</TranslatedText>}</h2>
                                                <p><TranslatedText>Tell us about your higher studies plan</TranslatedText></p>
                                            </div>
                                        </div>
                                        <button className="close-btn" onClick={closeStudiesPopup}>
                                            <X size={20} />
                                        </button>
                                    </div>

                                    {/* Popup Body */}
                                    <div className="popup-body">
                                        {!studyAnalysis ? (
                                            <>
                                                {/* Form */}
                                                <div className="study-form">
                                                    <div className="form-row">
                                                        <div className="form-group">
                                                            <label><TranslatedText>Country</TranslatedText></label>
                                                            <select
                                                                value={formData.country}
                                                                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                                                            >
                                                                <option value=""><TranslatedText>Select Country</TranslatedText></option>
                                                                {countries.map(c => (
                                                                    <option key={c} value={c}>{c}</option>
                                                                ))}
                                                            </select>
                                                        </div>
                                                        <div className="form-group">
                                                            <label><TranslatedText>Course Type</TranslatedText></label>
                                                            <select
                                                                value={formData.courseType}
                                                                onChange={(e) => setFormData({ ...formData, courseType: e.target.value })}
                                                            >
                                                                <option value=""><TranslatedText>Select Type</TranslatedText></option>
                                                                {courseTypes.map(t => (
                                                                    <option key={t} value={t}>{t}</option>
                                                                ))}
                                                            </select>
                                                        </div>
                                                    </div>

                                                    <div className="form-group">
                                                        <label><TranslatedText>Field / Program Name</TranslatedText></label>
                                                        <input
                                                            type="text"
                                                            placeholder="e.g. Computer Science, Data Science, MBA..."
                                                            value={formData.field}
                                                            onChange={(e) => setFormData({ ...formData, field: e.target.value })}
                                                        />
                                                    </div>

                                                    <div className="form-row">
                                                        <div className="form-group">
                                                            <label><TranslatedText>Budget (Optional)</TranslatedText></label>
                                                            <input
                                                                type="text"
                                                                placeholder="e.g. $50,000 - $80,000"
                                                                value={formData.budget}
                                                                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                                                            />
                                                        </div>
                                                        <div className="form-group">
                                                            <label><TranslatedText>Timeline (Optional)</TranslatedText></label>
                                                            <input
                                                                type="text"
                                                                placeholder="e.g. Fall 2025, 2026..."
                                                                value={formData.timeline}
                                                                onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                                                            />
                                                        </div>
                                                    </div>

                                                    <button
                                                        className="analyze-study-btn btn btn-primary"
                                                        onClick={analyzeStudyPath}
                                                        disabled={!formData.country || !formData.courseType || !formData.field || isAnalyzing}
                                                    >
                                                        {isAnalyzing ? (
                                                            <>
                                                                <RefreshCw size={18} className="spinning" />
                                                                <TranslatedText>Analyzing...</TranslatedText>
                                                            </>
                                                        ) : (
                                                            <>
                                                                <Sparkles size={18} />
                                                                <TranslatedText>Get AI Analysis</TranslatedText>
                                                            </>
                                                        )}
                                                    </button>
                                                </div>
                                            </>
                                        ) : (
                                            <>
                                                {/* Analysis Results */}
                                                <div className="study-analysis">
                                                    <div className="analysis-header">
                                                        <CheckCircle size={20} />
                                                        <span><TranslatedText>Analysis Complete!</TranslatedText></span>
                                                    </div>

                                                    <p className="analysis-summary">{studyAnalysis.summary}</p>

                                                    <div className="analysis-grid">
                                                        {/* Universities */}
                                                        <div className="analysis-card">
                                                            <h4><Award size={16} /> <TranslatedText>Top Universities</TranslatedText></h4>
                                                            <ul>
                                                                {studyAnalysis.topUniversities?.slice(0, 5).map((uni, i) => (
                                                                    <li key={i}>{uni}</li>
                                                                ))}
                                                            </ul>
                                                        </div>

                                                        {/* Cost */}
                                                        <div className="analysis-card">
                                                            <h4><DollarSign size={16} /> <TranslatedText>Estimated Cost</TranslatedText></h4>
                                                            <div className="cost-breakdown">
                                                                <div><span><TranslatedText>Tuition:</TranslatedText></span> {studyAnalysis.estimatedCost?.tuition}</div>
                                                                <div><span><TranslatedText>Living:</TranslatedText></span> {studyAnalysis.estimatedCost?.living}</div>
                                                                <div className="total"><span><TranslatedText>Total:</TranslatedText></span> {studyAnalysis.estimatedCost?.total}</div>
                                                            </div>
                                                        </div>

                                                        {/* Duration & Salary */}
                                                        <div className="analysis-card">
                                                            <h4><Clock size={16} /> <TranslatedText>Duration & ROI</TranslatedText></h4>
                                                            <div className="quick-stats">
                                                                <div><strong><TranslatedText>Duration:</TranslatedText></strong> {studyAnalysis.duration}</div>
                                                                <div><strong><TranslatedText>Avg Salary:</TranslatedText></strong> {studyAnalysis.averageSalary}</div>
                                                            </div>
                                                        </div>

                                                        {/* Requirements */}
                                                        <div className="analysis-card">
                                                            <h4><CheckCircle size={16} /> <TranslatedText>Requirements</TranslatedText></h4>
                                                            <ul>
                                                                {studyAnalysis.requirements?.slice(0, 4).map((req, i) => (
                                                                    <li key={i}>{req}</li>
                                                                ))}
                                                            </ul>
                                                        </div>

                                                        {/* Career Prospects */}
                                                        <div className="analysis-card full-width">
                                                            <h4><Briefcase size={16} /> <TranslatedText>Career Prospects</TranslatedText></h4>
                                                            <div className="career-tags">
                                                                {studyAnalysis.careerProspects?.map((job, i) => (
                                                                    <span key={i} className="career-tag">{job}</span>
                                                                ))}
                                                            </div>
                                                        </div>

                                                        {/* Tips */}
                                                        <div className="analysis-card full-width">
                                                            <h4><Zap size={16} /> <TranslatedText>Pro Tips</TranslatedText></h4>
                                                            <ul className="tips-list">
                                                                {studyAnalysis.tips?.map((tip, i) => (
                                                                    <li key={i}><ArrowRight size={12} /> {tip}</li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    </div>

                                                    <div className="analysis-actions">
                                                        <button className="btn btn-secondary" onClick={() => setStudyAnalysis(null)}>
                                                            <RefreshCw size={16} />
                                                            <TranslatedText>Try Another</TranslatedText>
                                                        </button>
                                                        <button className="btn btn-primary" onClick={closeStudiesPopup}>
                                                            <CheckCircle size={16} />
                                                            <TranslatedText>Done</TranslatedText>
                                                        </button>
                                                    </div>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                </motion.div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Locked Features - only show if profile not completed */}
                    {!profileCompleted && (
                        <motion.section
                            className="locked-section glass-card"
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.5 }}
                        >
                            <div className="locked-content">
                                <div className="blurred-preview">
                                    <div className="blur-card"></div>
                                    <div className="blur-card"></div>
                                    <div className="blur-card large"></div>
                                </div>

                                <div className="locked-overlay">
                                    <div className="lock-icon">
                                        <Lock size={32} />
                                    </div>
                                    <h3><TranslatedText>Personalized Roadmap Locked</TranslatedText></h3>
                                    <p><TranslatedText>Complete your academic profile to unlock AI-powered career navigation.</TranslatedText></p>
                                    <Link to="/academic-profile" className="btn btn-primary btn-lg">
                                        <TranslatedText>Complete Profile</TranslatedText>
                                        <ArrowRight size={20} />
                                    </Link>
                                </div>
                            </div>

                            <div className="locked-features">
                                <h4><TranslatedText>What you'll unlock:</TranslatedText></h4>
                                <ul>
                                    <li>
                                        <Map size={16} />
                                        <span><TranslatedText>Personalized 5-step career roadmap</TranslatedText></span>
                                    </li>
                                    <li>
                                        <Sparkles size={16} />
                                        <span><TranslatedText>AI-powered skill gap analysis</TranslatedText></span>
                                    </li>
                                    <li>
                                        <TrendingUp size={16} />
                                        <span><TranslatedText>Real-time market adaptation</TranslatedText></span>
                                    </li>
                                    <li>
                                        <Rocket size={16} />
                                        <span><TranslatedText>What-if career simulation</TranslatedText></span>
                                    </li>
                                </ul>
                            </div>
                        </motion.section>
                    )}
                </div>
            </div>
        </div>
    );
}

export default GeneralDashboard;
