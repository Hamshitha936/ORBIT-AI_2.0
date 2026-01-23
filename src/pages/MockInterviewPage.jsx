import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Mic, MicOff, Video, RefreshCw, Play, MessageSquare, CheckCircle, AlertCircle, Sparkles, User, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import './MockInterviewPage.css';

const GEMINI_API_KEY = 'AIzaSyB5AxCCq2fZgdljffIh6z9ypFqctGo32Hk';

const interviewRoles = [
    'Software Developer', 'Data Scientist', 'Product Manager', 'Frontend Developer',
    'Backend Developer', 'Full Stack Developer', 'DevOps Engineer', 'ML Engineer'
];

function MockInterviewPage() {
    const { profileCompleted } = useAuth();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [role, setRole] = useState('');
    const [experience, setExperience] = useState('fresher');
    const [isInterviewing, setIsInterviewing] = useState(false);
    const [currentQuestion, setCurrentQuestion] = useState('');
    const [userAnswer, setUserAnswer] = useState('');
    const [feedback, setFeedback] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [questionNumber, setQuestionNumber] = useState(0);
    const [score, setScore] = useState(0);

    const startInterview = async () => {
        if (!role) return;
        setIsInterviewing(true);
        setQuestionNumber(1);
        await getNextQuestion();
    };

    const getNextQuestion = async () => {
        setIsLoading(true);
        setFeedback(null);
        setUserAnswer('');

        try {
            const response = await fetch(
                `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        contents: [{ parts: [{ text: `You are an interviewer for a ${role} position. The candidate has ${experience} experience. Ask ONE technical or behavioral interview question. Be concise. Only output the question, nothing else.` }] }],
                        generationConfig: { temperature: 0.8, maxOutputTokens: 200 }
                    })
                }
            );
            const data = await response.json();
            setCurrentQuestion(data.candidates?.[0]?.content?.parts?.[0]?.text || 'Tell me about yourself.');
        } catch (error) {
            setCurrentQuestion('Tell me about a challenging project you worked on.');
        }
        setIsLoading(false);
    };

    const submitAnswer = async () => {
        if (!userAnswer.trim()) return;
        setIsLoading(true);

        try {
            const response = await fetch(
                `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        contents: [{
                            parts: [{
                                text: `You are evaluating an interview answer for a ${role} position.
Question: ${currentQuestion}
Answer: ${userAnswer}

Provide feedback in JSON (ONLY JSON, no markdown):
{"score": <1-10>, "strengths": ["<strength1>"], "improvements": ["<improvement1>"], "tip": "<one actionable tip>"}` }]
                        }],
                        generationConfig: { temperature: 0.5, maxOutputTokens: 500 }
                    })
                }
            );
            const data = await response.json();
            const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
            const jsonMatch = text?.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                const fb = JSON.parse(jsonMatch[0]);
                setFeedback(fb);
                setScore(prev => prev + fb.score);
            }
        } catch (error) {
            setFeedback({ score: 5, strengths: ["Good attempt"], improvements: ["Try to be more specific"], tip: "Use STAR method" });
        }
        setIsLoading(false);
    };

    const nextQuestion = () => {
        if (questionNumber < 5) {
            setQuestionNumber(prev => prev + 1);
            getNextQuestion();
        } else {
            setIsInterviewing(false);
        }
    };

    const endInterview = () => {
        setIsInterviewing(false);
        setQuestionNumber(0);
        setScore(0);
        setCurrentQuestion('');
        setFeedback(null);
    };

    // Lock check
    if (!profileCompleted) {
        return (
            <div className="interview-page">
                <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
                <div className={`page-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>
                    <div className="container">
                        <motion.div
                            className="locked-card glass-card"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            style={{ textAlign: 'center', padding: '60px 40px', maxWidth: '500px', margin: '100px auto' }}
                        >
                            <Lock size={64} style={{ color: 'var(--orange-400)', marginBottom: '24px' }} />
                            <h2>AI Mock Interview Locked</h2>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
                                Complete your academic profile to unlock AI Mock Interview and practice for your dream job.
                            </p>
                            <button className="btn btn-primary" onClick={() => navigate('/academic-profile')}>
                                Complete Profile
                            </button>
                        </motion.div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="interview-page">
            <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
            <div className={`page-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>
                <div className="container">
                    <motion.div className="page-header" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
                        <div className="header-content">
                            <div className="header-icon"><Video size={28} /></div>
                            <div>
                                <h1>AI Mock Interview</h1>
                                <p>Practice interviews with AI feedback</p>
                            </div>
                        </div>
                    </motion.div>

                    {!isInterviewing ? (
                        <motion.div className="setup-card glass-card" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            <h2>Start Your Mock Interview</h2>
                            <div className="setup-form">
                                <div className="form-group">
                                    <label>Target Role</label>
                                    <select value={role} onChange={e => setRole(e.target.value)}>
                                        <option value="">Select role...</option>
                                        {interviewRoles.map(r => <option key={r} value={r}>{r}</option>)}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Experience Level</label>
                                    <select value={experience} onChange={e => setExperience(e.target.value)}>
                                        <option value="fresher">Fresher (0-1 yr)</option>
                                        <option value="junior">Junior (1-3 yrs)</option>
                                        <option value="mid">Mid (3-5 yrs)</option>
                                        <option value="senior">Senior (5+ yrs)</option>
                                    </select>
                                </div>
                                <button className="btn btn-primary btn-lg" onClick={startInterview} disabled={!role}>
                                    <Play size={18} /> Start Interview
                                </button>
                            </div>
                            {score > 0 && <div className="final-score">Last Score: {score}/50</div>}
                        </motion.div>
                    ) : (
                        <div className="interview-session">
                            <div className="interview-header glass-card">
                                <span>Question {questionNumber} of 5</span>
                                <span className="score-badge">Score: {score}</span>
                                <button className="btn btn-outline btn-sm" onClick={endInterview}>End Interview</button>
                            </div>

                            <motion.div className="question-card glass-card" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                <div className="interviewer-avatar"><User size={24} /></div>
                                <div className="question-text">
                                    {isLoading && !currentQuestion ? 'Thinking...' : currentQuestion}
                                </div>
                            </motion.div>

                            {!feedback ? (
                                <div className="answer-section glass-card">
                                    <textarea
                                        placeholder="Type your answer here..."
                                        value={userAnswer}
                                        onChange={e => setUserAnswer(e.target.value)}
                                        rows={5}
                                    />
                                    <button className="btn btn-primary" onClick={submitAnswer} disabled={isLoading || !userAnswer.trim()}>
                                        {isLoading ? <><RefreshCw size={16} className="spinning" /> Analyzing...</> : <><MessageSquare size={16} /> Submit Answer</>}
                                    </button>
                                </div>
                            ) : (
                                <motion.div className="feedback-card glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                                    <div className="feedback-score">
                                        <span className="score-label">Score</span>
                                        <span className="score-value">{feedback.score}/10</span>
                                    </div>
                                    <div className="feedback-section">
                                        <h4><CheckCircle size={16} /> Strengths</h4>
                                        <ul>{feedback.strengths?.map((s, i) => <li key={i}>{s}</li>)}</ul>
                                    </div>
                                    <div className="feedback-section">
                                        <h4><AlertCircle size={16} /> Areas to Improve</h4>
                                        <ul>{feedback.improvements?.map((s, i) => <li key={i}>{s}</li>)}</ul>
                                    </div>
                                    <div className="feedback-tip">
                                        <Sparkles size={16} /> <strong>Pro Tip:</strong> {feedback.tip}
                                    </div>
                                    <button className="btn btn-primary" onClick={nextQuestion}>
                                        {questionNumber < 5 ? 'Next Question' : 'Finish Interview'}
                                    </button>
                                </motion.div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default MockInterviewPage;
