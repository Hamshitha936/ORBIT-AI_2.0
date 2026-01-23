import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    GraduationCap, Plus, MapPin, Clock, DollarSign, Award,
    BookOpen, Briefcase, CheckCircle, Sparkles, RefreshCw,
    ChevronRight, Target, Zap, X, ArrowRight, Lock, FileText,
    Calendar, Globe, Users, TrendingUp, AlertCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import './HigherStudiesPage.css';

// Gemini API key
const GEMINI_API_KEY = 'AIzaSyB5AxCCq2fZgdljffIh6z9ypFqctGo32Hk';

const countries = ['USA', 'Canada', 'UK', 'Germany', 'Australia', 'India', 'Singapore', 'Netherlands', 'Ireland', 'France'];
const courseTypes = ['Masters (MS/MSc)', 'MBA', 'M.Tech', 'PhD', 'PG Diploma', 'Professional Certificate'];

const popularPrograms = [
    { id: 'ms-cs', name: 'MS in Computer Science', country: 'USA', type: 'Masters', icon: <BookOpen size={24} /> },
    { id: 'mba-tech', name: 'MBA in Technology', country: 'USA', type: 'MBA', icon: <Briefcase size={24} /> },
    { id: 'ms-ds', name: 'MS in Data Science', country: 'USA', type: 'Masters', icon: <TrendingUp size={24} /> },
    { id: 'mtech-ai', name: 'M.Tech in AI/ML', country: 'India', type: 'M.Tech', icon: <Sparkles size={24} /> },
    { id: 'ms-uk', name: 'MSc in UK', country: 'UK', type: 'Masters', icon: <Globe size={24} /> },
    { id: 'phd-cs', name: 'PhD in Computer Science', country: 'USA', type: 'PhD', icon: <Award size={24} /> }
];

function HigherStudiesPage() {
    const { user, profileCompleted } = useAuth();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [trackedCourses, setTrackedCourses] = useState([]);
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [showAddModal, setShowAddModal] = useState(false);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [formData, setFormData] = useState({
        country: '',
        courseType: '',
        field: '',
        budget: '',
        timeline: ''
    });

    // Load tracked courses from localStorage
    useEffect(() => {
        const saved = localStorage.getItem('trackedCourses');
        if (saved) {
            setTrackedCourses(JSON.parse(saved));
        }
    }, []);

    // Save tracked courses to localStorage
    useEffect(() => {
        if (trackedCourses.length > 0) {
            localStorage.setItem('trackedCourses', JSON.stringify(trackedCourses));
        }
    }, [trackedCourses]);

    // Handle quick program click
    const handleProgramClick = (program) => {
        setFormData({
            country: program.country,
            courseType: program.type,
            field: program.name,
            budget: '',
            timeline: ''
        });
        setShowAddModal(true);
    };

    // Analyze with AI
    const analyzeAndAddCourse = async () => {
        if (!formData.country || !formData.courseType || !formData.field) return;

        setIsAnalyzing(true);

        try {
            const prompt = `You are an expert education counselor. Analyze this higher studies plan for an Indian student and provide comprehensive guidance.

Student's Choice:
- Country: ${formData.country}
- Course Type: ${formData.courseType}
- Field/Program: ${formData.field}
- Budget: ${formData.budget || 'Not specified'}
- Timeline: ${formData.timeline || 'Not specified'}

Provide a JSON response (ONLY JSON, no markdown) with:
{
    "summary": "<2-3 sentence overview>",
    "topUniversities": ["<5 best universities>"],
    "estimatedCost": {"tuition": "<annual range>", "living": "<annual range>", "total": "<2 year total>"},
    "duration": "<typical duration>",
    "requirements": {
        "academic": ["<academic requirements>"],
        "exams": ["<required exams like GRE, TOEFL, IELTS with scores>"],
        "documents": ["<required documents>"]
    },
    "examsToTake": [
        {"name": "<exam name>", "score": "<target score>", "importance": "mandatory|recommended", "prepTime": "<months>"}
    ],
    "timeline": [
        {"month": "<month>", "task": "<what to do>"}
    ],
    "careerProspects": ["<job roles>"],
    "averageSalary": "<salary range after graduation>",
    "scholarships": [{"name": "<scholarship>", "amount": "<amount>", "eligibility": "<brief>"}],
    "tips": ["<actionable tips>"],
    "alternatives": ["<alternative programs>"]
}`;

            const response = await fetch(
                `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        contents: [{ parts: [{ text: prompt }] }],
                        generationConfig: { temperature: 0.7, maxOutputTokens: 3000 }
                    })
                }
            );

            const data = await response.json();
            const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

            if (text) {
                const jsonMatch = text.match(/\{[\s\S]*\}/);
                if (jsonMatch) {
                    const analysis = JSON.parse(jsonMatch[0]);

                    const newCourse = {
                        id: Date.now(),
                        ...formData,
                        analysis,
                        addedAt: new Date().toISOString()
                    };

                    setTrackedCourses(prev => {
                        const updated = [...prev.filter(c => c.field !== formData.field), newCourse];
                        return updated.slice(0, 5); // Max 5 courses
                    });
                    setSelectedCourse(newCourse);
                    setShowAddModal(false);
                }
            }
        } catch (err) {
            console.error('Analysis error:', err);
        } finally {
            setIsAnalyzing(false);
        }
    };

    // Remove course
    const removeCourse = (courseId) => {
        setTrackedCourses(prev => prev.filter(c => c.id !== courseId));
        if (selectedCourse?.id === courseId) {
            setSelectedCourse(null);
        }
    };

    // Locked state
    if (!profileCompleted) {
        return (
            <div className="higher-studies-page">
                <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
                <div className={`page-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>
                    <div className="container">
                        <motion.div
                            className="locked-view glass-card"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <div className="locked-icon">
                                <Lock size={48} />
                            </div>
                            <h1>Higher Studies Locked</h1>
                            <p>Complete your academic profile to get personalized higher studies guidance.</p>
                            <div className="locked-features">
                                <div className="feature"><GraduationCap size={24} /><span>University Recommendations</span></div>
                                <div className="feature"><FileText size={24} /><span>Exam Requirements</span></div>
                                <div className="feature"><DollarSign size={24} /><span>Cost Analysis</span></div>
                            </div>
                            <Link to="/academic-profile" className="btn btn-primary btn-lg">
                                Complete Profile <ArrowRight size={20} />
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="higher-studies-page">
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
                            <div className="header-icon">
                                <GraduationCap size={28} />
                            </div>
                            <div>
                                <h1>Higher Studies Planner</h1>
                                <p>Plan your international education journey with AI-powered guidance</p>
                            </div>
                        </div>
                        <button className="add-btn btn btn-primary" onClick={() => setShowAddModal(true)}>
                            <Plus size={18} />
                            Add Course
                        </button>
                    </motion.div>

                    <div className="studies-layout">
                        {/* Left Panel - Tracked Courses */}
                        <div className="courses-panel">
                            <h2>Your Tracked Courses</h2>

                            {trackedCourses.length === 0 ? (
                                <div className="no-courses glass-card">
                                    <BookOpen size={40} />
                                    <p>No courses tracked yet</p>
                                    <span>Click on a program below or add a custom course</span>
                                </div>
                            ) : (
                                <div className="tracked-list">
                                    {trackedCourses.map((course, index) => (
                                        <motion.div
                                            key={course.id}
                                            className={`course-item glass-card ${selectedCourse?.id === course.id ? 'active' : ''}`}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                            onClick={() => setSelectedCourse(course)}
                                        >
                                            <div className="course-info">
                                                <h4>{course.field}</h4>
                                                <div className="course-meta">
                                                    <span><MapPin size={12} /> {course.country}</span>
                                                    <span>{course.courseType}</span>
                                                </div>
                                            </div>
                                            <button
                                                className="remove-btn"
                                                onClick={(e) => { e.stopPropagation(); removeCourse(course.id); }}
                                            >
                                                <X size={14} />
                                            </button>
                                        </motion.div>
                                    ))}
                                </div>
                            )}

                            {/* Popular Programs */}
                            <div className="popular-programs">
                                <h3>Popular Programs</h3>
                                <div className="programs-grid">
                                    {popularPrograms.map((program) => (
                                        <motion.div
                                            key={program.id}
                                            className="program-card"
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            onClick={() => handleProgramClick(program)}
                                        >
                                            <div className="program-icon">{program.icon}</div>
                                            <span>{program.name}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right Panel - Course Details */}
                        <div className="details-panel">
                            {selectedCourse ? (
                                <motion.div
                                    className="course-details"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                >
                                    {/* Course Header */}
                                    <div className="details-header glass-card">
                                        <div>
                                            <h2>{selectedCourse.field}</h2>
                                            <div className="details-meta">
                                                <span><MapPin size={14} /> {selectedCourse.country}</span>
                                                <span><Clock size={14} /> {selectedCourse.analysis?.duration}</span>
                                            </div>
                                        </div>
                                        <div className="cost-badge">
                                            <DollarSign size={16} />
                                            <span>{selectedCourse.analysis?.estimatedCost?.total}</span>
                                        </div>
                                    </div>

                                    {/* Summary */}
                                    <div className="summary-card glass-card">
                                        <p>{selectedCourse.analysis?.summary}</p>
                                    </div>

                                    {/* Exams Required */}
                                    <div className="section-card glass-card">
                                        <h3><FileText size={18} /> Exams to Take</h3>
                                        <div className="exams-list">
                                            {selectedCourse.analysis?.examsToTake?.map((exam, i) => (
                                                <div key={i} className="exam-item">
                                                    <div className="exam-info">
                                                        <strong>{exam.name}</strong>
                                                        <span className={`importance ${exam.importance}`}>{exam.importance}</span>
                                                    </div>
                                                    <div className="exam-details">
                                                        <span>Target: {exam.score}</span>
                                                        <span>Prep: {exam.prepTime}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Application Timeline */}
                                    <div className="section-card glass-card">
                                        <h3><Calendar size={18} /> Application Timeline</h3>
                                        <div className="timeline">
                                            {selectedCourse.analysis?.timeline?.map((item, i) => (
                                                <div key={i} className="timeline-item">
                                                    <div className="timeline-dot" />
                                                    <div className="timeline-content">
                                                        <span className="timeline-month">{item.month}</span>
                                                        <p>{item.task}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Top Universities */}
                                    <div className="section-card glass-card">
                                        <h3><Award size={18} /> Top Universities</h3>
                                        <div className="universities-list">
                                            {selectedCourse.analysis?.topUniversities?.map((uni, i) => (
                                                <div key={i} className="university-item">
                                                    <span className="rank">#{i + 1}</span>
                                                    <span>{uni}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Requirements */}
                                    <div className="requirements-grid">
                                        <div className="section-card glass-card">
                                            <h3><CheckCircle size={18} /> Academic Requirements</h3>
                                            <ul>
                                                {selectedCourse.analysis?.requirements?.academic?.map((req, i) => (
                                                    <li key={i}>{req}</li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div className="section-card glass-card">
                                            <h3><FileText size={18} /> Documents Needed</h3>
                                            <ul>
                                                {selectedCourse.analysis?.requirements?.documents?.map((doc, i) => (
                                                    <li key={i}>{doc}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>

                                    {/* Cost Breakdown */}
                                    <div className="section-card glass-card">
                                        <h3><DollarSign size={18} /> Cost Breakdown</h3>
                                        <div className="cost-grid">
                                            <div className="cost-item">
                                                <span>Tuition (Annual)</span>
                                                <strong>{selectedCourse.analysis?.estimatedCost?.tuition}</strong>
                                            </div>
                                            <div className="cost-item">
                                                <span>Living (Annual)</span>
                                                <strong>{selectedCourse.analysis?.estimatedCost?.living}</strong>
                                            </div>
                                            <div className="cost-item total">
                                                <span>Total Estimate</span>
                                                <strong>{selectedCourse.analysis?.estimatedCost?.total}</strong>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Scholarships */}
                                    <div className="section-card glass-card">
                                        <h3><Award size={18} /> Scholarships</h3>
                                        <div className="scholarships-list">
                                            {selectedCourse.analysis?.scholarships?.map((sch, i) => (
                                                <div key={i} className="scholarship-item">
                                                    <div>
                                                        <strong>{sch.name}</strong>
                                                        <p>{sch.eligibility}</p>
                                                    </div>
                                                    <span className="amount">{sch.amount}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Career Prospects */}
                                    <div className="section-card glass-card">
                                        <h3><Briefcase size={18} /> Career After Graduation</h3>
                                        <div className="career-info">
                                            <div className="salary-badge">
                                                <span>Expected Salary:</span>
                                                <strong>{selectedCourse.analysis?.averageSalary}</strong>
                                            </div>
                                            <div className="career-roles">
                                                {selectedCourse.analysis?.careerProspects?.map((role, i) => (
                                                    <span key={i} className="role-tag">{role}</span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Pro Tips */}
                                    <div className="section-card glass-card tips-card">
                                        <h3><Zap size={18} /> Pro Tips</h3>
                                        <ul className="tips-list">
                                            {selectedCourse.analysis?.tips?.map((tip, i) => (
                                                <li key={i}><ChevronRight size={14} /> {tip}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </motion.div>
                            ) : (
                                <div className="no-selection glass-card">
                                    <Target size={48} />
                                    <h3>Select a Course</h3>
                                    <p>Click on a tracked course or add a new one to see detailed information, exams, timeline, and tips.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Add Course Modal */}
            <AnimatePresence>
                {showAddModal && (
                    <motion.div
                        className="modal-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setShowAddModal(false)}
                    >
                        <motion.div
                            className="add-modal glass-card"
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="modal-header">
                                <h2><GraduationCap size={22} /> Add Course to Track</h2>
                                <button onClick={() => setShowAddModal(false)}><X size={20} /></button>
                            </div>

                            <div className="modal-body">
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Country</label>
                                        <select value={formData.country} onChange={(e) => setFormData({ ...formData, country: e.target.value })}>
                                            <option value="">Select Country</option>
                                            {countries.map(c => <option key={c} value={c}>{c}</option>)}
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label>Course Type</label>
                                        <select value={formData.courseType} onChange={(e) => setFormData({ ...formData, courseType: e.target.value })}>
                                            <option value="">Select Type</option>
                                            {courseTypes.map(t => <option key={t} value={t}>{t}</option>)}
                                        </select>
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Field / Program</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. MS in Computer Science, MBA..."
                                        value={formData.field}
                                        onChange={(e) => setFormData({ ...formData, field: e.target.value })}
                                    />
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Budget (Optional)</label>
                                        <input
                                            type="text"
                                            placeholder="e.g. $50,000"
                                            value={formData.budget}
                                            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Timeline (Optional)</label>
                                        <input
                                            type="text"
                                            placeholder="e.g. Fall 2025"
                                            value={formData.timeline}
                                            onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <button
                                    className="analyze-btn btn btn-primary"
                                    onClick={analyzeAndAddCourse}
                                    disabled={!formData.country || !formData.courseType || !formData.field || isAnalyzing}
                                >
                                    {isAnalyzing ? (
                                        <><RefreshCw size={18} className="spinning" /> Analyzing...</>
                                    ) : (
                                        <><Sparkles size={18} /> Analyze & Add Course</>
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

export default HigherStudiesPage;
