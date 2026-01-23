import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { BarChart3, Target, TrendingUp, CheckCircle, AlertCircle, BookOpen, Sparkles, RefreshCw, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import TranslatedText from '../components/TranslatedText';
import './SkillsGapPage.css';

const GEMINI_API_KEY = 'AIzaSyB5AxCCq2fZgdljffIh6z9ypFqctGo32Hk';

const targetRoles = [
    'Software Developer', 'Data Scientist', 'Frontend Developer', 'Backend Developer',
    'Full Stack Developer', 'DevOps Engineer', 'ML Engineer', 'Product Manager', 'UI/UX Designer'
];

function SkillsGapPage() {
    const { profileCompleted } = useAuth();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [targetRole, setTargetRole] = useState('');
    const [currentSkills, setCurrentSkills] = useState('');
    const [analysis, setAnalysis] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const analyzeGap = async () => {
        if (!targetRole || !currentSkills) return;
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
                                text: `Analyze skill gap for someone wanting to become a ${targetRole}.
Current Skills: ${currentSkills}

Provide analysis in JSON (ONLY JSON, no markdown):
{
    "matchPercentage": <0-100>,
    "strongSkills": [{"skill": "<name>", "level": "Strong"}],
    "gapSkills": [{"skill": "<name>", "priority": "High|Medium|Low", "resources": "<learning resource>"}],
    "recommendations": ["<recommendation1>", "<recommendation2>"],
    "timeToReady": "<estimated time>"
}` }]
                        }],
                        generationConfig: { temperature: 0.5, maxOutputTokens: 1000 }
                    })
                }
            );
            const data = await response.json();
            const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
            const jsonMatch = text?.match(/\{[\s\S]*\}/);
            if (jsonMatch) setAnalysis(JSON.parse(jsonMatch[0]));
        } catch (error) {
            console.error('Analysis failed:', error);
        }
        setIsLoading(false);
    };

    // Lock check
    if (!profileCompleted) {
        return (
            <div className="skills-page">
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
                            <h2><TranslatedText>Skills Gap Analysis Locked</TranslatedText></h2>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
                                <TranslatedText>Complete your academic profile to unlock Skills Gap Analysis and discover what skills you need.</TranslatedText>
                            </p>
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
        <div className="skills-page">
            <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
            <div className={`page-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>
                <div className="container">
                    <motion.div className="page-header" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
                        <div className="header-content">
                            <div className="header-icon"><BarChart3 size={28} /></div>
                            <div>
                                <h1><TranslatedText>Skills Gap Analysis</TranslatedText></h1>
                                <p><TranslatedText>Identify skills you need for your dream role</TranslatedText></p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div className="analysis-form glass-card" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <div className="form-grid">
                            <div className="form-group">
                                <label><Target size={16} /> <TranslatedText>Target Role</TranslatedText></label>
                                <select value={targetRole} onChange={e => setTargetRole(e.target.value)}>
                                    <option value=""><TranslatedText>Select target role...</TranslatedText></option>
                                    {targetRoles.map(r => <option key={r} value={r}><TranslatedText>{r}</TranslatedText></option>)}
                                </select>
                            </div>
                            <div className="form-group full-width">
                                <label><BookOpen size={16} /> <TranslatedText>Your Current Skills</TranslatedText></label>
                                <textarea
                                    placeholder="List your current skills (e.g., Python, JavaScript, React, SQL, Git...)"
                                    value={currentSkills}
                                    onChange={e => setCurrentSkills(e.target.value)}
                                    rows={3}
                                />
                            </div>
                            <button className="btn btn-primary analyze-btn" onClick={analyzeGap} disabled={isLoading || !targetRole || !currentSkills}>
                                {isLoading ? <><RefreshCw size={16} className="spinning" /> <TranslatedText>Analyzing...</TranslatedText></> : <><Sparkles size={16} /> <TranslatedText>Analyze Gap</TranslatedText></>}
                            </button>
                        </div>
                    </motion.div>

                    {analysis && (
                        <motion.div className="analysis-results" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                            <div className="match-card glass-card">
                                <div className="match-circle" style={{ '--progress': `${analysis.matchPercentage}%` }}>
                                    <span>{analysis.matchPercentage}%</span>
                                </div>
                                <div className="match-info">
                                    <h3><TranslatedText>Role Match Score</TranslatedText></h3>
                                    <p><TranslatedText>Estimated time to be job-ready</TranslatedText>: <strong>{analysis.timeToReady}</strong></p>
                                </div>
                            </div>

                            <div className="skills-grid">
                                <div className="skill-section glass-card">
                                    <h3><CheckCircle size={18} /> <TranslatedText>Your Strong Skills</TranslatedText></h3>
                                    <div className="skill-list">
                                        {analysis.strongSkills?.map((s, i) => (
                                            <span key={i} className="skill-tag strong"><TranslatedText>{s.skill}</TranslatedText></span>
                                        ))}
                                    </div>
                                </div>

                                <div className="skill-section glass-card">
                                    <h3><AlertCircle size={18} /> <TranslatedText>Skills to Develop</TranslatedText></h3>
                                    <div className="gap-list">
                                        {analysis.gapSkills?.map((s, i) => (
                                            <div key={i} className="gap-item">
                                                <div className="gap-header">
                                                    <span className="gap-skill"><TranslatedText>{s.skill}</TranslatedText></span>
                                                    <span className={`priority ${s.priority?.toLowerCase()}`}><TranslatedText>{s.priority}</TranslatedText></span>
                                                </div>
                                                <p className="gap-resource"><TranslatedText>{s.resources}</TranslatedText></p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="recommendations glass-card">
                                <h3><TrendingUp size={18} /> <TranslatedText>Recommendations</TranslatedText></h3>
                                <ul>
                                    {analysis.recommendations?.map((r, i) => <li key={i}><TranslatedText>{r}</TranslatedText></li>)}
                                </ul>
                            </div>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default SkillsGapPage;
