import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    BookOpen, Search, Filter, Clock, DollarSign, ExternalLink,
    Sparkles, X, Plus, RefreshCw, CheckCircle, Star, ArrowRight,
    Lock, Play, Award, Users, Globe, TrendingUp
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import './CoursesPage.css';

const GEMINI_API_KEY = 'AIzaSyAt-RyZg6G7b65UtHmG0Jki-TXRteDJJrc';

const interestOptions = [
    'Web Development', 'Data Science', 'Machine Learning', 'AI/Artificial Intelligence',
    'Cloud Computing', 'Cybersecurity', 'Mobile Development', 'DevOps',
    'Python Programming', 'JavaScript', 'React', 'Node.js', 'Java', 'AWS',
    'Digital Marketing', 'Product Management', 'UI/UX Design', 'Blockchain',
    'Data Analytics', 'SQL & Databases'
];

const platforms = [
    { id: 'coursera', name: 'Coursera', icon: '🎓', color: '#0056D2' },
    { id: 'udemy', name: 'Udemy', icon: '📚', color: '#A435F0' },
    { id: 'springboard', name: 'Springboard', icon: '🚀', color: '#FF6B35' }
];

function CoursesPage() {
    const { user, profileCompleted } = useAuth();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [showInterestModal, setShowInterestModal] = useState(false);
    const [selectedInterests, setSelectedInterests] = useState([]);
    const [customInterest, setCustomInterest] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [courses, setCourses] = useState([]);
    const [filterPlatform, setFilterPlatform] = useState('all');
    const [filterType, setFilterType] = useState('all');

    // Load saved interests
    useEffect(() => {
        const saved = localStorage.getItem('userInterests');
        if (saved) {
            setSelectedInterests(JSON.parse(saved));
        }
        const savedCourses = localStorage.getItem('recommendedCourses');
        if (savedCourses) {
            setCourses(JSON.parse(savedCourses));
        }
    }, []);

    // Toggle interest selection
    const toggleInterest = (interest) => {
        setSelectedInterests(prev =>
            prev.includes(interest)
                ? prev.filter(i => i !== interest)
                : [...prev, interest]
        );
    };

    // Add custom interest
    const addCustomInterest = () => {
        if (customInterest.trim() && !selectedInterests.includes(customInterest.trim())) {
            setSelectedInterests(prev => [...prev, customInterest.trim()]);
            setCustomInterest('');
        }
    };

    // Get course recommendations
    const getRecommendations = async () => {
        if (selectedInterests.length === 0) return;

        setIsLoading(true);
        localStorage.setItem('userInterests', JSON.stringify(selectedInterests));

        try {
            const prompt = `You are a course recommendation expert. Based on the user's interests, recommend the BEST courses from Coursera, Udemy, and Springboard.

User Interests: ${selectedInterests.join(', ')}

Provide exactly 12 course recommendations (4 from each platform) in JSON format (ONLY JSON, no markdown):
{
    "courses": [
        {
            "name": "<course name>",
            "platform": "coursera|udemy|springboard",
            "instructor": "<instructor name>",
            "duration": "<e.g. 4 weeks, 20 hours>",
            "type": "free|paid",
            "price": "<price or 'Free'>",
            "rating": <4.0-5.0>,
            "students": "<e.g. 100K+>",
            "level": "Beginner|Intermediate|Advanced",
            "skills": ["<skill1>", "<skill2>"],
            "description": "<1 sentence description>",
            "url": "<actual course URL from the platform>"
        }
    ]
}

IMPORTANT: 
- Use REAL courses that actually exist on these platforms
- Include actual working URLs
- Mix of free and paid courses
- Varied difficulty levels
- High-rated popular courses`;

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
                    setCourses(result.courses || []);
                    localStorage.setItem('recommendedCourses', JSON.stringify(result.courses || []));
                }
            }
        } catch (err) {
            console.error('Error getting recommendations:', err);
        } finally {
            setIsLoading(false);
            setShowInterestModal(false);
        }
    };

    // Filter courses
    const filteredCourses = courses.filter(course => {
        if (filterPlatform !== 'all' && course.platform !== filterPlatform) return false;
        if (filterType !== 'all' && course.type !== filterType) return false;
        return true;
    });

    // Locked state - requires profile completion
    if (!profileCompleted) {
        return (
            <div className="courses-page">
                <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
                <div className={`page-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>
                    <div className="container">
                        <motion.div
                            className="locked-view glass-card"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <div className="locked-icon"><Lock size={48} /></div>
                            <h1>Courses Locked</h1>
                            <p>Complete your profile to get personalized course recommendations.</p>
                            <div className="locked-features">
                                <div className="feature"><BookOpen size={24} /><span>Personalized Courses</span></div>
                                <div className="feature"><Star size={24} /><span>Top Rated</span></div>
                                <div className="feature"><Globe size={24} /><span>Multiple Platforms</span></div>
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
        <div className="courses-page">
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
                            <div className="header-icon"><BookOpen size={28} /></div>
                            <div>
                                <h1>Course Recommendations</h1>
                                <p>Discover top courses from Coursera, Udemy & Springboard</p>
                            </div>
                        </div>
                        <button className="btn btn-primary" onClick={() => setShowInterestModal(true)}>
                            <Sparkles size={18} />
                            {courses.length > 0 ? 'Update Interests' : 'Get Recommendations'}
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
                                    {courses.filter(c => c.platform === platform.id).length} courses
                                </span>
                            </motion.div>
                        ))}
                    </div>

                    {courses.length > 0 ? (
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
                                        <option value="coursera">Coursera</option>
                                        <option value="udemy">Udemy</option>
                                        <option value="springboard">Springboard</option>
                                    </select>
                                    <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
                                        <option value="all">All Types</option>
                                        <option value="free">Free</option>
                                        <option value="paid">Paid</option>
                                    </select>
                                </div>
                                <span className="results-count">{filteredCourses.length} courses found</span>
                            </div>

                            {/* Courses Grid */}
                            <div className="courses-grid">
                                {filteredCourses.map((course, index) => (
                                    <motion.div
                                        key={index}
                                        className="course-card glass-card"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        whileHover={{ y: -4 }}
                                    >
                                        <div className="course-header">
                                            <span className={`platform-badge ${course.platform}`}>
                                                {platforms.find(p => p.id === course.platform)?.icon} {course.platform}
                                            </span>
                                            <span className={`type-badge ${course.type}`}>
                                                {course.type === 'free' ? 'Free' : course.price}
                                            </span>
                                        </div>

                                        <h3>{course.name}</h3>
                                        <p className="instructor">by {course.instructor}</p>
                                        <p className="description">{course.description}</p>

                                        <div className="course-stats">
                                            <span><Star size={14} /> {course.rating}</span>
                                            <span><Users size={14} /> {course.students}</span>
                                            <span><Clock size={14} /> {course.duration}</span>
                                        </div>

                                        <div className="course-skills">
                                            {course.skills?.slice(0, 3).map((skill, i) => (
                                                <span key={i} className="skill-tag">{skill}</span>
                                            ))}
                                        </div>

                                        <div className="course-footer">
                                            <span className={`level-badge ${course.level?.toLowerCase()}`}>
                                                {course.level}
                                            </span>
                                            <a
                                                href={course.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="view-btn"
                                            >
                                                View Course <ExternalLink size={14} />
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
                            <Sparkles size={48} />
                            <h2>Get Personalized Course Recommendations</h2>
                            <p>Tell us your interests and we'll find the best courses for you from top platforms.</p>
                            <button className="btn btn-primary btn-lg" onClick={() => setShowInterestModal(true)}>
                                <Search size={20} />
                                Select Your Interests
                            </button>
                        </motion.div>
                    )}
                </div>
            </div>

            {/* Interest Selection Modal */}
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
                            className="interest-modal glass-card"
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="modal-header">
                                <h2><Sparkles size={22} /> Select Your Interests</h2>
                                <button onClick={() => setShowInterestModal(false)}><X size={20} /></button>
                            </div>

                            <div className="modal-body">
                                <p className="modal-subtitle">Choose topics you want to learn about</p>

                                <div className="interests-grid">
                                    {interestOptions.map(interest => (
                                        <motion.button
                                            key={interest}
                                            className={`interest-chip ${selectedInterests.includes(interest) ? 'selected' : ''}`}
                                            onClick={() => toggleInterest(interest)}
                                            whileTap={{ scale: 0.95 }}
                                        >
                                            {selectedInterests.includes(interest) && <CheckCircle size={14} />}
                                            {interest}
                                        </motion.button>
                                    ))}
                                </div>

                                <div className="custom-interest">
                                    <input
                                        type="text"
                                        placeholder="Add custom interest..."
                                        value={customInterest}
                                        onChange={(e) => setCustomInterest(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && addCustomInterest()}
                                    />
                                    <button onClick={addCustomInterest}><Plus size={18} /></button>
                                </div>

                                {selectedInterests.length > 0 && (
                                    <div className="selected-preview">
                                        <span>Selected:</span>
                                        {selectedInterests.map(i => (
                                            <span key={i} className="selected-tag">
                                                {i}
                                                <X size={12} onClick={() => toggleInterest(i)} />
                                            </span>
                                        ))}
                                    </div>
                                )}

                                <button
                                    className="btn btn-primary btn-lg get-courses-btn"
                                    onClick={getRecommendations}
                                    disabled={selectedInterests.length === 0 || isLoading}
                                >
                                    {isLoading ? (
                                        <><RefreshCw size={18} className="spinning" /> Finding Courses...</>
                                    ) : (
                                        <><Search size={18} /> Get {selectedInterests.length > 0 ? `${selectedInterests.length * 4}+` : ''} Course Recommendations</>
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

export default CoursesPage;
