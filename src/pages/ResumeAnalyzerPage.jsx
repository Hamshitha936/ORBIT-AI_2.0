import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Upload, FileText, CheckCircle, AlertTriangle, TrendingUp,
    Sparkles, Target, Award, BookOpen, Briefcase, RefreshCw,
    X, ChevronRight, Zap, Star, AlertCircle, Download, Eye, Lock, ArrowRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import './ResumeAnalyzerPage.css';

// Gemini API configuration
const GEMINI_API_KEY = 'AIzaSyAt-RyZg6G7b65UtHmG0Jki-TXRteDJJrc';

function ResumeAnalyzerPage() {
    const { user, profileCompleted } = useAuth();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [file, setFile] = useState(null);
    const [resumeText, setResumeText] = useState('');
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [analysisResult, setAnalysisResult] = useState(null);
    const [error, setError] = useState('');
    const fileInputRef = useRef(null);

    // Handle file upload
    const handleFileUpload = async (event) => {
        const uploadedFile = event.target.files[0];
        if (!uploadedFile) return;

        // Check file type
        const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
        if (!validTypes.includes(uploadedFile.type)) {
            setError('Please upload a PDF, DOCX, or TXT file');
            return;
        }

        // Check file size (max 5MB)
        if (uploadedFile.size > 5 * 1024 * 1024) {
            setError('File size must be less than 5MB');
            return;
        }

        setFile(uploadedFile);
        setError('');
        setAnalysisResult(null);

        // Read file content
        try {
            const text = await readFileContent(uploadedFile);
            setResumeText(text);
        } catch (err) {
            setError('Failed to read file content. Please try again.');
            console.error('File read error:', err);
        }
    };

    // Read file content based on type
    const readFileContent = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();

            reader.onload = (e) => {
                if (file.type === 'text/plain') {
                    resolve(e.target.result);
                } else {
                    // For PDF/DOCX, we can't extract text in browser
                    // User needs to paste the content manually
                    resolve('');
                }
            };

            reader.onerror = () => reject(new Error('Failed to read file'));

            if (file.type === 'text/plain') {
                reader.readAsText(file);
            } else {
                // Just resolve empty for PDF/DOCX - user will paste text
                resolve('');
            }
        });
    };

    // Analyze resume with Gemini API
    const analyzeResume = async () => {
        if (!resumeText && !file) {
            setError('Please upload a resume and paste the text content');
            return;
        }

        if (!resumeText.trim()) {
            setError('Please paste your resume text in the text area');
            return;
        }

        setIsAnalyzing(true);
        setError('');

        try {
            const prompt = `You are an expert resume analyzer and career coach. Analyze the following resume and provide a comprehensive evaluation.

Resume Content:
${resumeText}

Please analyze this resume and respond with a JSON object (and ONLY the JSON object, no markdown formatting) in the following format:
{
    "overallScore": <number from 0-100>,
    "summary": "<brief 2-3 sentence summary of the resume>",
    "strengths": [
        {"title": "<strength title>", "description": "<explanation>"}
    ],
    "improvements": [
        {"title": "<area to improve>", "description": "<specific suggestion>", "priority": "high|medium|low"}
    ],
    "keywordAnalysis": {
        "presentKeywords": ["<relevant keywords found>"],
        "missingKeywords": ["<recommended keywords to add>"]
    },
    "sectionScores": {
        "formatting": <0-100>,
        "experience": <0-100>,
        "skills": <0-100>,
        "education": <0-100>,
        "impact": <0-100>
    },
    "atsCompatibility": {
        "score": <0-100>,
        "issues": ["<any ATS compatibility issues>"]
    },
    "actionableSteps": [
        "<specific actionable step 1>",
        "<specific actionable step 2>",
        "<specific actionable step 3>"
    ]
}

Be specific, constructive, and provide actionable feedback. Focus on how to make this resume more effective for job applications.`;

            const response = await fetch(
                `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        contents: [{
                            parts: [{ text: prompt }]
                        }],
                        generationConfig: {
                            temperature: 0.7,
                            maxOutputTokens: 2048,
                        }
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                console.error('API Error:', data);
                throw new Error(data.error?.message || 'Failed to analyze resume');
            }

            const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

            if (!text) {
                throw new Error('No response from AI');
            }

            // Parse JSON from response
            const jsonMatch = text.match(/\{[\s\S]*\}/);
            if (!jsonMatch) {
                throw new Error('Invalid response format');
            }

            const result = JSON.parse(jsonMatch[0]);
            setAnalysisResult(result);

        } catch (err) {
            console.error('Analysis error:', err);
            setError(err.message || 'Failed to analyze resume. Please try again.');
        } finally {
            setIsAnalyzing(false);
        }
    };

    // Get score color based on value
    const getScoreColor = (score) => {
        if (score >= 80) return '#22c55e';
        if (score >= 60) return '#f59e0b';
        if (score >= 40) return '#f97316';
        return '#ef4444';
    };

    // Get priority color
    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'high': return '#ef4444';
            case 'medium': return '#f59e0b';
            case 'low': return '#22c55e';
            default: return '#94a3b8';
        }
    };

    // Clear file and reset
    const handleClear = () => {
        setFile(null);
        setResumeText('');
        setAnalysisResult(null);
        setError('');
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    // Locked state if profile not completed
    if (!profileCompleted) {
        return (
            <div className="resume-analyzer-page">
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
                            <h1>Resume Analyzer Locked</h1>
                            <p>Complete your academic profile to unlock AI-powered resume analysis.</p>

                            <div className="locked-features">
                                <div className="feature">
                                    <FileText size={24} />
                                    <span>AI Resume Analysis</span>
                                </div>
                                <div className="feature">
                                    <TrendingUp size={24} />
                                    <span>Section-wise Scoring</span>
                                </div>
                                <div className="feature">
                                    <Zap size={24} />
                                    <span>Enhancement Tips</span>
                                </div>
                            </div>

                            <Link to="/academic-profile" className="btn btn-primary btn-lg">
                                Complete Profile
                                <ArrowRight size={20} />
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="resume-analyzer-page">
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
                                <FileText size={28} />
                            </div>
                            <div>
                                <h1>Resume Analyzer</h1>
                                <p>Upload your resume to get AI-powered analysis and enhancement tips</p>
                            </div>
                        </div>
                        <span className="ai-badge">
                            <Sparkles size={14} />
                            Powered by Gemini AI
                        </span>
                    </motion.div>

                    <div className="analyzer-layout">
                        {/* Upload Section */}
                        <motion.div
                            className="upload-section glass-card"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                        >
                            <h2>
                                <Upload size={20} />
                                Upload Your Resume
                            </h2>

                            <div
                                className={`upload-zone ${file ? 'has-file' : ''}`}
                                onClick={() => fileInputRef.current?.click()}
                            >
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept=".pdf,.docx,.txt"
                                    onChange={handleFileUpload}
                                    hidden
                                />

                                {file ? (
                                    <div className="file-preview">
                                        <FileText size={40} />
                                        <span className="file-name">{file.name}</span>
                                        <span className="file-size">
                                            {(file.size / 1024).toFixed(1)} KB
                                        </span>
                                        <button
                                            className="remove-file"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleClear();
                                            }}
                                        >
                                            <X size={16} />
                                        </button>
                                    </div>
                                ) : (
                                    <div className="upload-placeholder">
                                        <Upload size={48} />
                                        <span className="upload-text">
                                            Click to upload or drag and drop
                                        </span>
                                        <span className="upload-hint">
                                            PDF, DOCX, or TXT (max 5MB)
                                        </span>
                                    </div>
                                )}
                            </div>

                            {/* Text input fallback for PDFs */}
                            {file && file.type !== 'text/plain' && (
                                <div className="text-fallback">
                                    <p className="fallback-note">
                                        <AlertCircle size={14} />
                                        For best results, paste your resume text below:
                                    </p>
                                    <textarea
                                        className="resume-textarea"
                                        placeholder="Paste your resume content here..."
                                        value={resumeText}
                                        onChange={(e) => setResumeText(e.target.value)}
                                        rows={8}
                                    />
                                </div>
                            )}

                            {error && (
                                <motion.div
                                    className="error-message"
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                >
                                    <AlertTriangle size={16} />
                                    {error}
                                </motion.div>
                            )}

                            <button
                                className="analyze-btn btn btn-primary"
                                onClick={analyzeResume}
                                disabled={!file || isAnalyzing}
                            >
                                {isAnalyzing ? (
                                    <>
                                        <RefreshCw size={18} className="spinning" />
                                        Analyzing...
                                    </>
                                ) : (
                                    <>
                                        <Sparkles size={18} />
                                        Analyze Resume
                                    </>
                                )}
                            </button>
                        </motion.div>

                        {/* Results Section */}
                        <div className="results-section">
                            <AnimatePresence mode="wait">
                                {isAnalyzing && (
                                    <motion.div
                                        className="analyzing-state glass-card"
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                    >
                                        <div className="analyzing-animation">
                                            <RefreshCw size={48} className="spinning" />
                                        </div>
                                        <h3>Analyzing Your Resume</h3>
                                        <p>Our AI is reviewing your resume for formatting, content, keywords, and ATS compatibility...</p>
                                        <div className="analyzing-steps">
                                            <span className="step active">Parsing content</span>
                                            <span className="step">Evaluating structure</span>
                                            <span className="step">Checking keywords</span>
                                            <span className="step">Generating tips</span>
                                        </div>
                                    </motion.div>
                                )}

                                {!isAnalyzing && !analysisResult && (
                                    <motion.div
                                        className="empty-state glass-card"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                    >
                                        <Eye size={48} />
                                        <h3>No Analysis Yet</h3>
                                        <p>Upload your resume to get personalized feedback and improvement tips.</p>
                                        <ul className="feature-list">
                                            <li><CheckCircle size={16} /> Overall score and rating</li>
                                            <li><CheckCircle size={16} /> Skills and keyword analysis</li>
                                            <li><CheckCircle size={16} /> ATS compatibility check</li>
                                            <li><CheckCircle size={16} /> Actionable improvement tips</li>
                                        </ul>
                                    </motion.div>
                                )}

                                {analysisResult && (
                                    <motion.div
                                        className="analysis-results"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                    >
                                        {/* Overall Score Card */}
                                        <div className="score-card glass-card">
                                            <div className="score-header">
                                                <h3>Overall Score</h3>
                                                <button className="retry-btn" onClick={analyzeResume}>
                                                    <RefreshCw size={16} />
                                                    Re-analyze
                                                </button>
                                            </div>
                                            <div className="score-display">
                                                <div
                                                    className="score-circle"
                                                    style={{
                                                        background: `conic-gradient(${getScoreColor(analysisResult.overallScore)} ${analysisResult.overallScore * 3.6}deg, rgba(255,255,255,0.1) 0deg)`
                                                    }}
                                                >
                                                    <div className="score-inner">
                                                        <span className="score-value">{analysisResult.overallScore}</span>
                                                        <span className="score-label">/ 100</span>
                                                    </div>
                                                </div>
                                                <p className="score-summary">{analysisResult.summary}</p>
                                            </div>
                                        </div>

                                        {/* Section Scores */}
                                        <div className="section-scores glass-card">
                                            <h3>
                                                <BarChart3 size={18} />
                                                Section Breakdown
                                            </h3>
                                            <div className="scores-grid">
                                                {Object.entries(analysisResult.sectionScores || {}).map(([key, value]) => (
                                                    <div key={key} className="score-item">
                                                        <div className="score-item-header">
                                                            <span className="score-item-label">
                                                                {key.charAt(0).toUpperCase() + key.slice(1)}
                                                            </span>
                                                            <span
                                                                className="score-item-value"
                                                                style={{ color: getScoreColor(value) }}
                                                            >
                                                                {value}%
                                                            </span>
                                                        </div>
                                                        <div className="score-bar">
                                                            <motion.div
                                                                className="score-bar-fill"
                                                                initial={{ width: 0 }}
                                                                animate={{ width: `${value}%` }}
                                                                style={{ background: getScoreColor(value) }}
                                                            />
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Strengths */}
                                        <div className="strengths-card glass-card">
                                            <h3>
                                                <Award size={18} />
                                                Strengths
                                            </h3>
                                            <div className="strengths-list">
                                                {analysisResult.strengths?.map((strength, index) => (
                                                    <motion.div
                                                        key={index}
                                                        className="strength-item"
                                                        initial={{ opacity: 0, x: -10 }}
                                                        animate={{ opacity: 1, x: 0 }}
                                                        transition={{ delay: index * 0.1 }}
                                                    >
                                                        <CheckCircle size={18} />
                                                        <div>
                                                            <strong>{strength.title}</strong>
                                                            <p>{strength.description}</p>
                                                        </div>
                                                    </motion.div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Improvements */}
                                        <div className="improvements-card glass-card">
                                            <h3>
                                                <TrendingUp size={18} />
                                                Areas to Improve
                                            </h3>
                                            <div className="improvements-list">
                                                {analysisResult.improvements?.map((item, index) => (
                                                    <motion.div
                                                        key={index}
                                                        className="improvement-item"
                                                        initial={{ opacity: 0, x: -10 }}
                                                        animate={{ opacity: 1, x: 0 }}
                                                        transition={{ delay: index * 0.1 }}
                                                    >
                                                        <span
                                                            className="priority-badge"
                                                            style={{ background: getPriorityColor(item.priority) }}
                                                        >
                                                            {item.priority}
                                                        </span>
                                                        <div>
                                                            <strong>{item.title}</strong>
                                                            <p>{item.description}</p>
                                                        </div>
                                                    </motion.div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Keywords Analysis */}
                                        <div className="keywords-card glass-card">
                                            <h3>
                                                <Target size={18} />
                                                Keyword Analysis
                                            </h3>
                                            <div className="keywords-sections">
                                                <div className="keywords-present">
                                                    <h4>Present Keywords</h4>
                                                    <div className="keyword-tags">
                                                        {analysisResult.keywordAnalysis?.presentKeywords?.map((keyword, index) => (
                                                            <span key={index} className="keyword-tag present">
                                                                {keyword}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                                <div className="keywords-missing">
                                                    <h4>Recommended to Add</h4>
                                                    <div className="keyword-tags">
                                                        {analysisResult.keywordAnalysis?.missingKeywords?.map((keyword, index) => (
                                                            <span key={index} className="keyword-tag missing">
                                                                + {keyword}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* ATS Compatibility */}
                                        <div className="ats-card glass-card">
                                            <h3>
                                                <Briefcase size={18} />
                                                ATS Compatibility
                                            </h3>
                                            <div className="ats-score">
                                                <div
                                                    className="ats-meter"
                                                    style={{
                                                        '--ats-score': `${analysisResult.atsCompatibility?.score || 0}%`,
                                                        '--ats-color': getScoreColor(analysisResult.atsCompatibility?.score || 0)
                                                    }}
                                                >
                                                    <span>{analysisResult.atsCompatibility?.score || 0}%</span>
                                                </div>
                                                <p>ATS Friendly Score</p>
                                            </div>
                                            {analysisResult.atsCompatibility?.issues?.length > 0 && (
                                                <div className="ats-issues">
                                                    <h4>Issues Found:</h4>
                                                    <ul>
                                                        {analysisResult.atsCompatibility.issues.map((issue, index) => (
                                                            <li key={index}>
                                                                <AlertTriangle size={14} />
                                                                {issue}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}
                                        </div>

                                        {/* Action Steps */}
                                        <div className="action-steps glass-card">
                                            <h3>
                                                <Zap size={18} />
                                                Next Steps
                                            </h3>
                                            <div className="steps-list">
                                                {analysisResult.actionableSteps?.map((step, index) => (
                                                    <motion.div
                                                        key={index}
                                                        className="step-item"
                                                        initial={{ opacity: 0, y: 10 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        transition={{ delay: index * 0.1 }}
                                                    >
                                                        <span className="step-number">{index + 1}</span>
                                                        <p>{step}</p>
                                                    </motion.div>
                                                ))}
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Missing icon import fix
const BarChart3 = ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" /><path d="M18 17V9" /><path d="M13 17V5" /><path d="M8 17v-3" />
    </svg>
);

export default ResumeAnalyzerPage;
