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

const GEMINI_API_KEY = 'AIzaSyDXKdtKKTVaDGF4n0q6Ad8u-s2tbuqjXIQ';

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

            const data = await response.json();
            const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
            const jsonMatch = text?.match(/\{[\s\S]*\}/);

            if (jsonMatch) {
                const result = JSON.parse(jsonMatch[0]);
                setQuestions(result.questions || []);
            }
        } catch (error) {
            console.error('Failed to generate questions:', error);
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

    if (!profileCompleted) {
        return (
            <div className="assessment-page">
                <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
                <div className={`page-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>
                    <div className="container">
                        <motion.div className="locked-card glass-card" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            <Brain size={48} />
                            <h2><TranslatedText>Skill Assessment Locked</TranslatedText></h2>
                            <p><TranslatedText>Complete your profile to access diagnostic assessments.</TranslatedText></p>
                            <button className="btn btn-primary" onClick={() => navigate('/academic-profile')}>
                                <TranslatedText>Complete Profile</TranslatedText>
                            </button>
                        </motion.div>
                    </div>
                </div>
            </div>
        );
    }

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
                                <span className={`difficulty-badge ${questions[currentQuestion].difficulty}`}>
                                    {questions[currentQuestion].difficulty}
                                </span>
                                <h3>{questions[currentQuestion].question}</h3>

                                <div className="options-list">
                                    {questions[currentQuestion].options.map((option, idx) => (
                                        <motion.button
                                            key={idx}
                                            className={`option-btn ${answers[currentQuestion] === idx ? 'selected' : ''}`}
                                            onClick={() => handleAnswer(idx)}
                                            whileHover={{ scale: 1.01 }}
                                            whileTap={{ scale: 0.99 }}
                                        >
                                            {option}
                                        </motion.button>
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
