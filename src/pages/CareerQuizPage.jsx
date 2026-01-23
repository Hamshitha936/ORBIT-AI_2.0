import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Brain, ArrowRight, ArrowLeft, CheckCircle, Sparkles,
    RotateCcw, Target, Briefcase, Code, Palette, Users,
    TrendingUp, Heart, Lightbulb, Shield
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import './CareerQuizPage.css';

const questions = [
    {
        id: 1,
        question: "What type of activities do you enjoy most?",
        options: [
            { text: "Solving puzzles and logical problems", traits: ["analytical", "tech"] },
            { text: "Creating art, designs, or writing", traits: ["creative", "design"] },
            { text: "Helping and working with people", traits: ["social", "leadership"] },
            { text: "Building or fixing things", traits: ["practical", "engineering"] }
        ]
    },
    {
        id: 2,
        question: "How do you prefer to work?",
        options: [
            { text: "Independently with deep focus", traits: ["analytical", "research"] },
            { text: "In creative brainstorming sessions", traits: ["creative", "innovation"] },
            { text: "Leading and motivating a team", traits: ["leadership", "management"] },
            { text: "Hands-on with practical tasks", traits: ["practical", "tech"] }
        ]
    },
    {
        id: 3,
        question: "What subjects interest you the most?",
        options: [
            { text: "Mathematics and Science", traits: ["analytical", "engineering"] },
            { text: "Arts and Literature", traits: ["creative", "design"] },
            { text: "Business and Economics", traits: ["business", "management"] },
            { text: "Technology and Computers", traits: ["tech", "innovation"] }
        ]
    },
    {
        id: 4,
        question: "What's your ideal work environment?",
        options: [
            { text: "A tech company or startup", traits: ["tech", "innovation"] },
            { text: "A creative studio or agency", traits: ["creative", "design"] },
            { text: "A hospital or social organization", traits: ["social", "healthcare"] },
            { text: "A corporate office or bank", traits: ["business", "management"] }
        ]
    },
    {
        id: 5,
        question: "What motivates you the most?",
        options: [
            { text: "Solving complex challenges", traits: ["analytical", "research"] },
            { text: "Creating something beautiful", traits: ["creative", "design"] },
            { text: "Making a positive impact", traits: ["social", "leadership"] },
            { text: "Financial success and stability", traits: ["business", "management"] }
        ]
    },
    {
        id: 6,
        question: "How do you handle problems?",
        options: [
            { text: "Analyze data and find patterns", traits: ["analytical", "tech"] },
            { text: "Think outside the box creatively", traits: ["creative", "innovation"] },
            { text: "Discuss with others for solutions", traits: ["social", "leadership"] },
            { text: "Take practical step-by-step approach", traits: ["practical", "engineering"] }
        ]
    },
    {
        id: 7,
        question: "What's your dream achievement?",
        options: [
            { text: "Invent something revolutionary", traits: ["innovation", "research"] },
            { text: "Create art that inspires millions", traits: ["creative", "design"] },
            { text: "Lead a successful organization", traits: ["leadership", "management"] },
            { text: "Build solutions that help people", traits: ["tech", "social"] }
        ]
    }
];

const careerPaths = {
    tech: {
        name: "Technology & Software",
        icon: Code,
        careers: ["Software Developer", "Data Scientist", "AI Engineer", "DevOps Engineer"],
        color: "#6366f1"
    },
    analytical: {
        name: "Research & Analysis",
        icon: Brain,
        careers: ["Data Analyst", "Research Scientist", "Business Analyst", "Statistician"],
        color: "#8b5cf6"
    },
    creative: {
        name: "Creative & Design",
        icon: Palette,
        careers: ["UI/UX Designer", "Graphic Designer", "Content Creator", "Game Designer"],
        color: "#ec4899"
    },
    leadership: {
        name: "Leadership & Management",
        icon: Users,
        careers: ["Product Manager", "Project Manager", "HR Manager", "Team Lead"],
        color: "#f59e0b"
    },
    business: {
        name: "Business & Finance",
        icon: TrendingUp,
        careers: ["Investment Banker", "Financial Analyst", "Entrepreneur", "Consultant"],
        color: "#22c55e"
    },
    social: {
        name: "Social Impact",
        icon: Heart,
        careers: ["Social Worker", "NGO Manager", "Counselor", "Public Health"],
        color: "#ef4444"
    },
    engineering: {
        name: "Engineering",
        icon: Shield,
        careers: ["Mechanical Engineer", "Civil Engineer", "Electrical Engineer", "Robotics"],
        color: "#06b6d4"
    },
    innovation: {
        name: "Innovation & Startups",
        icon: Lightbulb,
        careers: ["Startup Founder", "Product Innovator", "Tech Evangelist", "Venture Analyst"],
        color: "#f97316"
    }
};

function CareerQuizPage() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState([]);
    const [showResults, setShowResults] = useState(false);
    const [results, setResults] = useState(null);

    const handleAnswer = (option) => {
        const newAnswers = [...answers, option.traits];
        setAnswers(newAnswers);

        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(prev => prev + 1);
        } else {
            calculateResults(newAnswers);
        }
    };

    const calculateResults = (allAnswers) => {
        const traitCount = {};
        allAnswers.flat().forEach(trait => {
            traitCount[trait] = (traitCount[trait] || 0) + 1;
        });

        const sortedTraits = Object.entries(traitCount)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 3)
            .map(([trait]) => trait);

        const topCareers = sortedTraits
            .filter(trait => careerPaths[trait])
            .map(trait => careerPaths[trait]);

        setResults({ traits: sortedTraits, careers: topCareers });
        setShowResults(true);
    };

    const restartQuiz = () => {
        setCurrentQuestion(0);
        setAnswers([]);
        setShowResults(false);
        setResults(null);
    };

    const progress = ((currentQuestion + 1) / questions.length) * 100;

    return (
        <div className="quiz-page">
            <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
            <div className={`page-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>
                <div className="container">
                    {!showResults ? (
                        <motion.div
                            className="quiz-container glass-card"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <div className="quiz-header">
                                <div className="quiz-icon"><Brain size={32} /></div>
                                <h1>Career Personality Quiz</h1>
                                <p>Discover your ideal career path based on your interests</p>
                            </div>

                            <div className="progress-bar">
                                <div className="progress-fill" style={{ width: `${progress}%` }} />
                                <span className="progress-text">{currentQuestion + 1} / {questions.length}</span>
                            </div>

                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={currentQuestion}
                                    className="question-card"
                                    initial={{ opacity: 0, x: 50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -50 }}
                                >
                                    <h2>{questions[currentQuestion].question}</h2>
                                    <div className="options-grid">
                                        {questions[currentQuestion].options.map((option, idx) => (
                                            <motion.button
                                                key={idx}
                                                className="option-btn"
                                                onClick={() => handleAnswer(option)}
                                                whileHover={{ scale: 1.02 }}
                                                whileTap={{ scale: 0.98 }}
                                            >
                                                {option.text}
                                            </motion.button>
                                        ))}
                                    </div>
                                </motion.div>
                            </AnimatePresence>

                            {currentQuestion > 0 && (
                                <button
                                    className="back-btn"
                                    onClick={() => {
                                        setCurrentQuestion(prev => prev - 1);
                                        setAnswers(prev => prev.slice(0, -1));
                                    }}
                                >
                                    <ArrowLeft size={18} /> Previous
                                </button>
                            )}
                        </motion.div>
                    ) : (
                        <motion.div
                            className="results-container"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                        >
                            <div className="results-header glass-card">
                                <Sparkles size={40} className="results-icon" />
                                <h1>Your Career Personality Results</h1>
                                <p>Based on your answers, here are your ideal career paths</p>
                            </div>

                            <div className="careers-grid">
                                {results?.careers.map((career, idx) => {
                                    const Icon = career.icon;
                                    return (
                                        <motion.div
                                            key={idx}
                                            className="career-result-card glass-card"
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: idx * 0.1 }}
                                            style={{ '--accent-color': career.color }}
                                        >
                                            <div className="career-icon" style={{ background: career.color }}>
                                                <Icon size={28} />
                                            </div>
                                            <h3>{career.name}</h3>
                                            <div className="career-list">
                                                {career.careers.map((c, i) => (
                                                    <span key={i} className="career-tag">
                                                        <CheckCircle size={12} /> {c}
                                                    </span>
                                                ))}
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>

                            <button className="btn btn-primary btn-lg restart-btn" onClick={restartQuiz}>
                                <RotateCcw size={18} /> Take Quiz Again
                            </button>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default CareerQuizPage;
