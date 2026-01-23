import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    GraduationCap, Calculator, Search, TrendingUp, MapPin,
    Building, Award, BookOpen, Target, ArrowRight
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import './CollegePredictorPage.css';

const examTypes = [
    { id: 'jee', name: 'JEE Main', maxScore: 300 },
    { id: 'neet', name: 'NEET', maxScore: 720 },
    { id: 'boards', name: '12th Boards', maxScore: 100 },
    { id: 'cat', name: 'CAT', maxScore: 100 }
];

const collegeData = {
    jee: [
        { name: "IIT Bombay", minRank: 1, maxRank: 1000, location: "Mumbai", type: "IIT" },
        { name: "IIT Delhi", minRank: 1, maxRank: 1200, location: "Delhi", type: "IIT" },
        { name: "IIT Madras", minRank: 1, maxRank: 1500, location: "Chennai", type: "IIT" },
        { name: "IIT Kanpur", minRank: 500, maxRank: 3000, location: "Kanpur", type: "IIT" },
        { name: "IIT Kharagpur", minRank: 500, maxRank: 4000, location: "Kharagpur", type: "IIT" },
        { name: "NIT Trichy", minRank: 3000, maxRank: 15000, location: "Trichy", type: "NIT" },
        { name: "NIT Warangal", minRank: 4000, maxRank: 20000, location: "Warangal", type: "NIT" },
        { name: "BITS Pilani", minRank: 1000, maxRank: 10000, location: "Pilani", type: "Private" },
        { name: "VIT Vellore", minRank: 10000, maxRank: 100000, location: "Vellore", type: "Private" },
        { name: "SRM Chennai", minRank: 20000, maxRank: 200000, location: "Chennai", type: "Private" }
    ],
    neet: [
        { name: "AIIMS Delhi", minScore: 680, maxScore: 720, location: "Delhi", type: "Govt" },
        { name: "JIPMER", minScore: 650, maxScore: 700, location: "Puducherry", type: "Govt" },
        { name: "CMC Vellore", minScore: 600, maxScore: 680, location: "Vellore", type: "Private" },
        { name: "MAMC Delhi", minScore: 620, maxScore: 680, location: "Delhi", type: "Govt" },
        { name: "KMC Manipal", minScore: 550, maxScore: 650, location: "Manipal", type: "Private" },
        { name: "SRM Medical", minScore: 500, maxScore: 600, location: "Chennai", type: "Private" }
    ],
    boards: [
        { name: "St. Stephen's College", minScore: 95, maxScore: 100, location: "Delhi", type: "College" },
        { name: "Hindu College", minScore: 93, maxScore: 99, location: "Delhi", type: "College" },
        { name: "Christ University", minScore: 85, maxScore: 95, location: "Bangalore", type: "Private" },
        { name: "Loyola College", minScore: 85, maxScore: 95, location: "Chennai", type: "College" }
    ],
    cat: [
        { name: "IIM Ahmedabad", minScore: 99, maxScore: 100, location: "Ahmedabad", type: "IIM" },
        { name: "IIM Bangalore", minScore: 98, maxScore: 100, location: "Bangalore", type: "IIM" },
        { name: "IIM Calcutta", minScore: 97, maxScore: 100, location: "Kolkata", type: "IIM" },
        { name: "XLRI", minScore: 95, maxScore: 99, location: "Jamshedpur", type: "Private" },
        { name: "FMS Delhi", minScore: 98, maxScore: 100, location: "Delhi", type: "Govt" }
    ]
};

function CollegePredictorPage() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [examType, setExamType] = useState('');
    const [score, setScore] = useState('');
    const [predictions, setPredictions] = useState([]);
    const [searched, setSearched] = useState(false);

    const predictColleges = () => {
        if (!examType || !score) return;

        const scoreNum = parseFloat(score);
        const colleges = collegeData[examType] || [];

        let filtered;
        if (examType === 'jee') {
            // JEE uses rank, lower is better
            filtered = colleges.filter(c => scoreNum >= c.minRank && scoreNum <= c.maxRank * 1.5);
        } else {
            // Others use score, higher is better
            filtered = colleges.filter(c => scoreNum >= c.minScore * 0.9 && scoreNum <= c.maxScore);
        }

        setPredictions(filtered);
        setSearched(true);
    };

    return (
        <div className="predictor-page">
            <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
            <div className={`page-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>
                <div className="container">
                    <motion.div
                        className="page-header"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div className="header-content">
                            <div className="header-icon"><GraduationCap size={28} /></div>
                            <div>
                                <h1>College Predictor</h1>
                                <p>Find colleges based on your exam scores</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="predictor-form glass-card"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div className="form-grid">
                            <div className="form-group">
                                <label><BookOpen size={16} /> Select Exam</label>
                                <select value={examType} onChange={(e) => setExamType(e.target.value)}>
                                    <option value="">Choose exam type</option>
                                    {examTypes.map(exam => (
                                        <option key={exam.id} value={exam.id}>{exam.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="form-group">
                                <label><Calculator size={16} /> {examType === 'jee' ? 'Your Rank' : 'Your Score'}</label>
                                <input
                                    type="number"
                                    placeholder={examType === 'jee' ? 'Enter rank (e.g. 5000)' : 'Enter score'}
                                    value={score}
                                    onChange={(e) => setScore(e.target.value)}
                                />
                            </div>
                            <button className="btn btn-primary predict-btn" onClick={predictColleges}>
                                <Search size={18} /> Predict Colleges
                            </button>
                        </div>
                    </motion.div>

                    {searched && (
                        <motion.div
                            className="predictions-section"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                        >
                            <h2><Target size={20} /> {predictions.length} Colleges Found</h2>

                            {predictions.length > 0 ? (
                                <div className="colleges-grid">
                                    {predictions.map((college, idx) => (
                                        <motion.div
                                            key={idx}
                                            className="college-card glass-card"
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: idx * 0.1 }}
                                        >
                                            <div className="college-type">{college.type}</div>
                                            <h3>{college.name}</h3>
                                            <div className="college-meta">
                                                <span><MapPin size={14} /> {college.location}</span>
                                                <span><Award size={14} /> {examType === 'jee' ? `Rank: ${college.minRank}-${college.maxRank}` : `Score: ${college.minScore}+`}</span>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            ) : (
                                <div className="no-results glass-card">
                                    <p>No colleges found for your score. Try adjusting your search.</p>
                                </div>
                            )}
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default CollegePredictorPage;
