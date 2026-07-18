import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
    Brain, Target, TrendingUp, CheckCircle, XCircle, Award,
    ChevronRight, RotateCcw, Sparkles, BarChart3, Clock, Zap
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import TranslatedText from '../components/TranslatedText';
import './SkillAssessmentPage.css';

const GEMINI_API_KEY = 'AIzaSyAt-RyZg6G7b65UtHmG0Jki-TXRteDJJrc';

const skillDomains = [
    { id: 'web-dev', name: 'Web Development', icon: '💻', color: '#3b82f6' },
    { id: 'data-science', name: 'Data Science', icon: '📊', color: '#8b5cf6' },
    { id: 'ml-ai', name: 'Machine Learning', icon: '🤖', color: '#ec4899' },
    { id: 'cloud', name: 'Cloud Computing', icon: '☁️', color: '#06b6d4' },
    { id: 'mobile', name: 'Mobile Development', icon: '📱', color: '#10b981' },
    { id: 'devops', name: 'DevOps', icon: '⚙️', color: '#f59e0b' },
];

function SkillAssessmentPage() {
    const { user, profileCompleted } = useAuth();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [selectedDomain, setSelectedDomain] = useState(null);
    const [questions, setQuestions] = useState([]);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [showResults, setShowResults] = useState(false);
    const [results, setResults] = useState(null);
    const [assessmentHistory, setAssessmentHistory] = useState([]);

    // Load assessment history
    useEffect(() => {
        const history = JSON.parse(localStorage.getItem('assessmentHistory') || '[]');
        setAssessmentHistory(history);
    }, []);

    // Fallback sample questions for each domain
    const getFallbackQuestions = (domainId) => {
        const fallbackData = {
            'web-dev': [
                { id: 1, question: "What does HTML stand for?", options: ["A) Hyper Text Markup Language", "B) High Tech Modern Language", "C) Hyper Transfer Markup Language", "D) Home Tool Markup Language"], correct: 0, difficulty: "easy", topic: "HTML Basics" },
                { id: 2, question: "Which CSS property is used to change text color?", options: ["A) text-color", "B) font-color", "C) color", "D) text-style"], correct: 2, difficulty: "easy", topic: "CSS Styling" },
                { id: 3, question: "What is the correct syntax to create a function in JavaScript?", options: ["A) function = myFunc()", "B) function myFunc()", "C) create myFunc()", "D) func myFunc()"], correct: 1, difficulty: "easy", topic: "JavaScript Functions" },
                { id: 4, question: "Which HTTP method is used to send data to a server?", options: ["A) GET", "B) PUT", "C) POST", "D) SEND"], correct: 2, difficulty: "medium", topic: "HTTP Methods" },
                { id: 5, question: "What is the purpose of the 'useEffect' hook in React?", options: ["A) To create state", "B) To handle side effects", "C) To render components", "D) To define props"], correct: 1, difficulty: "medium", topic: "React Hooks" },
                { id: 6, question: "What does API stand for?", options: ["A) Application Programming Interface", "B) Applied Program Integration", "C) Application Process Integration", "D) Applied Programming Interface"], correct: 0, difficulty: "medium", topic: "Web APIs" },
                { id: 7, question: "Which of these is NOT a JavaScript framework?", options: ["A) React", "B) Angular", "C) Django", "D) Vue"], correct: 2, difficulty: "medium", topic: "JavaScript Frameworks" },
                { id: 8, question: "What is the purpose of a closure in JavaScript?", options: ["A) To close the browser", "B) To maintain access to outer scope variables", "C) To end a function", "D) To close a connection"], correct: 1, difficulty: "hard", topic: "JavaScript Closures" },
                { id: 9, question: "What is the virtual DOM in React?", options: ["A) A copy of the browser DOM", "B) A lightweight representation of the real DOM", "C) A database for storing DOM elements", "D) A CSS framework"], correct: 1, difficulty: "hard", topic: "React Virtual DOM" },
                { id: 10, question: "What is the time complexity of Array.prototype.map()?", options: ["A) O(1)", "B) O(log n)", "C) O(n)", "D) O(n²)"], correct: 2, difficulty: "hard", topic: "JavaScript Performance" }
            ],
            'data-science': [
                { id: 1, question: "What is a DataFrame in Pandas?", options: ["A) A graph", "B) A 2D labeled data structure", "C) A database", "D) A machine learning model"], correct: 1, difficulty: "easy", topic: "Pandas Basics" },
                { id: 2, question: "Which Python library is used for data visualization?", options: ["A) NumPy", "B) Matplotlib", "C) Pandas", "D) Scikit-learn"], correct: 1, difficulty: "easy", topic: "Data Visualization" },
                { id: 3, question: "What does SQL stand for?", options: ["A) Structured Query Language", "B) Simple Query Language", "C) Standard Query Logic", "D) Structured Question Language"], correct: 0, difficulty: "easy", topic: "SQL Basics" },
                { id: 4, question: "What is the purpose of data normalization?", options: ["A) To delete data", "B) To scale features to a similar range", "C) To increase data size", "D) To corrupt data"], correct: 1, difficulty: "medium", topic: "Data Preprocessing" },
                { id: 5, question: "Which metric is used for classification problems?", options: ["A) Mean Squared Error", "B) R-squared", "C) Accuracy", "D) Mean Absolute Error"], correct: 2, difficulty: "medium", topic: "ML Metrics" },
                { id: 6, question: "What is overfitting?", options: ["A) Model fits training data too well", "B) Model doesn't fit any data", "C) Model is too small", "D) Model is too fast"], correct: 0, difficulty: "medium", topic: "Model Evaluation" },
                { id: 7, question: "What type of chart is best for showing proportions?", options: ["A) Line chart", "B) Bar chart", "C) Pie chart", "D) Scatter plot"], correct: 2, difficulty: "medium", topic: "Data Visualization" },
                { id: 8, question: "What is the purpose of cross-validation?", options: ["A) To test on multiple subsets", "B) To increase training data", "C) To speed up training", "D) To reduce features"], correct: 0, difficulty: "hard", topic: "Model Validation" },
                { id: 9, question: "What is a p-value in hypothesis testing?", options: ["A) The probability of observing results given H0 is true", "B) The price value", "C) The percentage value", "D) The power value"], correct: 0, difficulty: "hard", topic: "Statistics" },
                { id: 10, question: "What is feature engineering?", options: ["A) Building physical features", "B) Creating new features from existing data", "C) Removing all features", "D) Copying features"], correct: 1, difficulty: "hard", topic: "Feature Engineering" }
            ]
        };
        return fallbackData[domainId] || fallbackData['web-dev'];
    };

    // Generate diagnostic questions
    const startAssessment = async (domain) => {
        setSelectedDomain(domain);
        setIsLoading(true);
        setQuestions([]);
        setAnswers({});
        setCurrentQuestion(0);
        setShowResults(false);

        try {
            const response = await fetch(
                `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        contents: [{
                            parts: [{
                                text: `Generate a diagnostic skill assessment quiz for ${domain.name}.

Create exactly 10 multiple-choice questions that test different skill levels (beginner to advanced).
Mix difficulty: 3 easy, 4 medium, 3 hard questions.

Return ONLY valid JSON (no markdown):
{
    "questions": [
        {
            "id": 1,
            "question": "<question text>",
            "options": ["A) <option>", "B) <option>", "C) <option>", "D) <option>"],
            "correct": 0,
            "difficulty": "easy|medium|hard",
            "topic": "<specific topic being tested>",
            "explanation": "<brief explanation of correct answer>"
        }
    ]
}`
                            }]
                        }],
                        generationConfig: { temperature: 0.7, maxOutputTokens: 4000 }
                    })
                }
            );

            if (!response.ok) {
                // API failed, use fallback questions
                console.log('API unavailable, using fallback questions');
                setQuestions(getFallbackQuestions(domain.id));
                setIsLoading(false);
                return;
            }

            const data = await response.json();
            const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
            const jsonMatch = text?.match(/\{[\s\S]*\}/);

            if (jsonMatch) {
                const result = JSON.parse(jsonMatch[0]);
                setQuestions(result.questions || getFallbackQuestions(domain.id));
            } else {
                setQuestions(getFallbackQuestions(domain.id));
            }
        } catch (error) {
            console.error('Failed to generate questions:', error);
            // Use fallback on error
            setQuestions(getFallbackQuestions(domain.id));
        }
        setIsLoading(false);
    };

    // Handle answer selection
    const handleAnswer = (optionIndex) => {
        setAnswers(prev => ({
            ...prev,
            [currentQuestion]: optionIndex
        }));
    };

    // Move to next question
    const nextQuestion = () => {
        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(prev => prev + 1);
        } else {
            calculateResults();
        }
    };

    // Calculate and show results
    const calculateResults = async () => {
        setIsLoading(true);

        let correct = 0;
        let easyCorrect = 0, easyTotal = 0;
        let mediumCorrect = 0, mediumTotal = 0;
        let hardCorrect = 0, hardTotal = 0;
        const weakTopics = [];
        const strongTopics = [];

        questions.forEach((q, idx) => {
            const isCorrect = answers[idx] === q.correct;
            if (isCorrect) correct++;

            if (q.difficulty === 'easy') {
                easyTotal++;
                if (isCorrect) easyCorrect++;
            } else if (q.difficulty === 'medium') {
                mediumTotal++;
                if (isCorrect) mediumCorrect++;
            } else {
                hardTotal++;
                if (isCorrect) hardCorrect++;
            }

            if (!isCorrect) {
                weakTopics.push(q.topic);
            } else {
                strongTopics.push(q.topic);
            }
        });

        const score = Math.round((correct / questions.length) * 100);
        const previousAssessments = assessmentHistory.filter(a => a.domain === selectedDomain.id);
        const previousScore = previousAssessments.length > 0
            ? previousAssessments[previousAssessments.length - 1].score
            : null;
        const improvement = previousScore ? score - previousScore : null;

        const resultData = {
            domain: selectedDomain.id,
            domainName: selectedDomain.name,
            score,
            correct,
            total: questions.length,
            easyScore: easyTotal > 0 ? Math.round((easyCorrect / easyTotal) * 100) : 0,
            mediumScore: mediumTotal > 0 ? Math.round((mediumCorrect / mediumTotal) * 100) : 0,
            hardScore: hardTotal > 0 ? Math.round((hardCorrect / hardTotal) * 100) : 0,
            weakTopics: [...new Set(weakTopics)],
            strongTopics: [...new Set(strongTopics)],
            previousScore,
            improvement,
            date: new Date().toISOString(),
            level: score >= 80 ? 'Advanced' : score >= 60 ? 'Intermediate' : score >= 40 ? 'Beginner' : 'Novice'
        };

        // Save to history
        const newHistory = [...assessmentHistory, resultData];
        localStorage.setItem('assessmentHistory', JSON.stringify(newHistory));
        setAssessmentHistory(newHistory);

        setResults(resultData);
        setShowResults(true);
        setIsLoading(false);
    };

    // Reset assessment
    const resetAssessment = () => {
        setSelectedDomain(null);
        setQuestions([]);
        setCurrentQuestion(0);
        setAnswers({});
        setShowResults(false);
        setResults(null);
    };

    // Get improvement stats
    const getImprovementStats = () => {
        const domainStats = {};
        assessmentHistory.forEach(a => {
            if (!domainStats[a.domain]) {
                domainStats[a.domain] = { first: a.score, last: a.score, count: 1, name: a.domainName };
            } else {
                domainStats[a.domain].last = a.score;
                domainStats[a.domain].count++;
            }
        });
        return domainStats;
    };

    // Page is always accessible - no profile lock

    return (
        <div className="assessment-page">
            <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
            <div className={`page-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>
                <div className="container">
                    {/* Header */}
                    <motion.div className="page-header" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
                        <div className="header-content">
                            <div className="header-icon"><Brain size={28} /></div>
                            <div>
                                <h1><TranslatedText>Adaptive Skill Assessment</TranslatedText></h1>
                                <p><TranslatedText>Diagnose your skills and track improvement over time</TranslatedText></p>
                            </div>
                        </div>
                    </motion.div>

                    {!selectedDomain && !showResults && (
                        <>
                            {/* Progress Overview */}
                            {assessmentHistory.length > 0 && (
                                <motion.div className="progress-overview glass-card" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                    <h3><BarChart3 size={20} /> <TranslatedText>Your Progress</TranslatedText></h3>
                                    <div className="progress-stats">
                                        {Object.entries(getImprovementStats()).map(([domain, stats]) => (
                                            <div key={domain} className="progress-stat">
                                                <span className="stat-name">{stats.name}</span>
                                                <div className="stat-scores">
                                                    <span className="old-score">{stats.first}%</span>
                                                    <ChevronRight size={16} />
                                                    <span className="new-score">{stats.last}%</span>
                                                </div>
                                                {stats.last > stats.first && (
                                                    <span className="improvement">+{stats.last - stats.first}%</span>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}

                            {/* Domain Selection */}
                            <motion.div className="domain-selection" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                <h3><Target size={20} /> <TranslatedText>Choose a Skill Domain</TranslatedText></h3>
                                <div className="domains-grid">
                                    {skillDomains.map(domain => (
                                        <motion.button
                                            key={domain.id}
                                            className="domain-card glass-card"
                                            onClick={() => startAssessment(domain)}
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            style={{ '--domain-color': domain.color }}
                                        >
                                            <span className="domain-icon">{domain.icon}</span>
                                            <span className="domain-name"><TranslatedText>{domain.name}</TranslatedText></span>
                                            <span className="domain-action"><TranslatedText>Start Assessment</TranslatedText> <ChevronRight size={16} /></span>
                                        </motion.button>
                                    ))}
                                </div>
                            </motion.div>
                        </>
                    )}

                    {/* Loading */}
                    {isLoading && (
                        <motion.div className="loading-state glass-card" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            <Sparkles size={48} className="spinning" />
                            <h3><TranslatedText>Generating your personalized assessment...</TranslatedText></h3>
                        </motion.div>
                    )}

                    {/* Quiz */}
                    {selectedDomain && questions.length > 0 && !showResults && !isLoading && (
                        <motion.div className="quiz-container" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            <div className="quiz-header glass-card">
                                <div className="quiz-info">
                                    <span className="domain-badge" style={{ background: selectedDomain.color }}>
                                        {selectedDomain.icon} {selectedDomain.name}
                                    </span>
                                    <span className="question-counter">
                                        Question {currentQuestion + 1} of {questions.length}
                                    </span>
                                </div>
                                <div className="progress-bar">
                                    <div
                                        className="progress-fill"
                                        style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                                    />
                                </div>
                            </div>

                            <div className="question-card glass-card">
                                <div className="question-number">
                                    Question {currentQuestion + 1} of {questions.length}
                                    <span className={`difficulty-badge ${questions[currentQuestion].difficulty}`}>
                                        {questions[currentQuestion].difficulty}
                                    </span>
                                </div>

                                <h3 className="question-text">{questions[currentQuestion].question}</h3>

                                <div className="options-list">
                                    {questions[currentQuestion].options.map((option, idx) => (
                                        <div
                                            key={idx}
                                            className={`option-item ${answers[currentQuestion] === idx ? 'selected' : ''}`}
                                            onClick={() => handleAnswer(idx)}
                                        >
                                            <div className="option-checkbox">
                                                {answers[currentQuestion] === idx && <CheckCircle size={16} />}
                                            </div>
                                            <span className="option-text">{option}</span>
                                        </div>
                                    ))}
                                </div>

                                <button
                                    className="btn btn-primary next-btn"
                                    onClick={nextQuestion}
                                    disabled={answers[currentQuestion] === undefined}
                                >
                                    {currentQuestion < questions.length - 1 ? (
                                        <><TranslatedText>Next</TranslatedText> <ChevronRight size={18} /></>
                                    ) : (
                                        <><TranslatedText>Finish Assessment</TranslatedText> <Award size={18} /></>
                                    )}
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {/* Results */}
                    {showResults && results && (
                        <motion.div className="results-container" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
                            <div className="results-header glass-card">
                                <div className="score-circle" style={{ '--score': results.score }}>
                                    <span className="score-value">{results.score}%</span>
                                    <span className="score-label">{results.level}</span>
                                </div>
                                <div className="score-details">
                                    <h2><TranslatedText>Assessment Complete!</TranslatedText></h2>
                                    <p>{results.correct} of {results.total} correct answers</p>
                                    {results.improvement !== null && (
                                        <div className={`improvement-badge ${results.improvement >= 0 ? 'positive' : 'negative'}`}>
                                            <TrendingUp size={16} />
                                            {results.improvement >= 0 ? '+' : ''}{results.improvement}% vs last attempt
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="results-grid">
                                <div className="result-card glass-card">
                                    <h4><TranslatedText>Difficulty Breakdown</TranslatedText></h4>
                                    <div className="difficulty-bars">
                                        <div className="diff-bar">
                                            <span>Easy</span>
                                            <div className="bar"><div className="fill easy" style={{ width: `${results.easyScore}%` }} /></div>
                                            <span>{results.easyScore}%</span>
                                        </div>
                                        <div className="diff-bar">
                                            <span>Medium</span>
                                            <div className="bar"><div className="fill medium" style={{ width: `${results.mediumScore}%` }} /></div>
                                            <span>{results.mediumScore}%</span>
                                        </div>
                                        <div className="diff-bar">
                                            <span>Hard</span>
                                            <div className="bar"><div className="fill hard" style={{ width: `${results.hardScore}%` }} /></div>
                                            <span>{results.hardScore}%</span>
                                        </div>
                                    </div>
                                </div>

                                {results.weakTopics.length > 0 && (
                                    <div className="result-card glass-card weak">
                                        <h4><XCircle size={18} /> <TranslatedText>Areas to Improve</TranslatedText></h4>
                                        <div className="topics-list">
                                            {results.weakTopics.map((topic, idx) => (
                                                <span key={idx} className="topic-tag weak">{topic}</span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {results.strongTopics.length > 0 && (
                                    <div className="result-card glass-card strong">
                                        <h4><CheckCircle size={18} /> <TranslatedText>Your Strengths</TranslatedText></h4>
                                        <div className="topics-list">
                                            {results.strongTopics.map((topic, idx) => (
                                                <span key={idx} className="topic-tag strong">{topic}</span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="results-actions">
                                <button className="btn btn-secondary" onClick={resetAssessment}>
                                    <RotateCcw size={18} /> <TranslatedText>Take Another Assessment</TranslatedText>
                                </button>
                                <button className="btn btn-primary" onClick={() => navigate('/learning-roadmap')}>
                                    <Zap size={18} /> <TranslatedText>Start Learning Path</TranslatedText>
                                </button>
                            </div>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default SkillAssessmentPage;
