import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User, RefreshCw, Sparkles, Minimize2, Compass, Search, ExternalLink } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { learningPathApi } from '../services/learningPathApi';
import './ChatBot.css';

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY || '';
const GROQ_MODEL = 'llama-3.3-70b-versatile';

const MODES = {
    general: {
        label: 'Chat',
        icon: '💬',
        placeholder: 'Ask about careers, studies...',
        systemPrompt: `You are ORBIT AI, a friendly and helpful career guidance assistant for the ORBIT Career Navigator platform. 

Your expertise includes:
- Career advice and planning
- Higher education guidance (MS, MBA, PhD programs)
- Resume tips and job search strategies
- Skill development recommendations
- Industry trends and job market insights

Guidelines:
- Be concise and helpful (max 2-3 paragraphs per response)
- Use bullet points for lists
- Be encouraging and supportive
- Focus on actionable advice
- If asked about something outside career/education, politely redirect

You are chatting with a student/professional looking for career guidance.`,
        suggestions: [
            { text: "Best career for CS grad?", icon: "💼" },
            { text: "MS in USA requirements", icon: "🎓" },
            { text: "Top skills to learn 2025", icon: "🚀" },
            { text: "Resume tips for freshers", icon: "📝" },
        ]
    },
    pathCreator: {
        label: 'Create Path',
        icon: '🧭',
        placeholder: 'Describe what you want to learn...',
        systemPrompt: `You are ORBIT AI's Learning Path Creator. Your job is to help users create a personalized learning path through natural conversation.

You need to extract these fields from the conversation:
- topic (what they want to learn)
- goal (what they want to achieve)
- current_level (beginner/intermediate/advanced)
- learning_style (visual/auditory/reading/kinesthetic)
- hours_per_week (how many hours they can dedicate)
- deadline_weeks (how many weeks they have)

Guidelines:
- Start by asking what they want to learn and their goal
- Ask follow-up questions naturally to fill in missing fields
- Use sensible defaults if they don't specify: current_level="beginner", learning_style="visual", hours_per_week=8, deadline_weeks=8
- When you have enough info (at minimum: topic and goal), respond with EXACTLY this JSON block at the END of your message (after your conversational text):
  |||PATH_READY|||{"topic":"...","goal":"...","current_level":"...","learning_style":"...","hours_per_week":N,"deadline_weeks":N}|||END|||
- Be conversational and friendly, not robotic
- Only include the JSON block when you're confident you have enough info`,
        suggestions: [
            { text: "I want to learn Python for data science", icon: "🐍" },
            { text: "Help me learn web development", icon: "🌐" },
            { text: "I need a machine learning roadmap", icon: "🤖" },
        ]
    },
    research: {
        label: 'Research',
        icon: '🔍',
        placeholder: 'Ask about skills, salaries, careers...',
        systemPrompt: `You are ORBIT AI's Career Research Assistant. You help users research career paths, salary information, and skill demands.

Your knowledge includes current market data:
- Full Stack Developer: $95K-$150K, Very High demand, +25% growth
- Frontend Developer: $80K-$130K, High demand, +22% growth  
- Backend Developer: $90K-$145K, High demand, +20% growth
- Data Scientist: $100K-$160K, Very High demand, +35% growth
- ML Engineer: $120K-$180K, Very High demand, +40% growth
- DevOps Engineer: $100K-$160K, Very High demand, +30% growth
- Cloud Architect: $130K-$190K, High demand, +26% growth
- Security Engineer: $100K-$165K, Very High demand, +33% growth
- Mobile Developer: $85K-$140K, High demand, +18% growth
- Data Engineer: $95K-$155K, High demand, +28% growth

Guidelines:
- Provide specific salary ranges, demand levels, and growth percentages
- Compare roles when asked
- Recommend skills based on career goals
- Be data-driven and specific
- Keep responses focused and concise (2-3 paragraphs max)`,
        suggestions: [
            { text: "Compare ML Engineer vs Data Scientist", icon: "📊" },
            { text: "Highest paying tech roles?", icon: "💰" },
            { text: "Skills for cloud computing career", icon: "☁️" },
        ]
    }
};

function ChatBot() {
    const [isOpen, setIsOpen] = useState(false);
    const [activeMode, setActiveMode] = useState('general');
    const [conversations, setConversations] = useState({
        general: [{ role: 'assistant', content: "Hi! 👋 I'm ORBIT AI, your career assistant. How can I help you today?" }],
        pathCreator: [{ role: 'assistant', content: "Hey! 🧭 Tell me what you'd like to learn, and I'll build you a personalized learning path. What topic are you interested in?" }],
        research: [{ role: 'assistant', content: "Hi! 🔍 I can help you research career paths, salaries, and skill demands. What would you like to know?" }]
    });
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showSuggestions, setShowSuggestions] = useState({ general: true, pathCreator: true, research: true });
    const [pathReady, setPathReady] = useState(null); // Holds extracted path params
    const [isGeneratingPath, setIsGeneratingPath] = useState(false);
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();

    const messages = conversations[activeMode];
    const mode = MODES[activeMode];

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    useEffect(() => {
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 300);
        }
    }, [isOpen, activeMode]);

    const sendToGroq = async (userMessage, systemPrompt) => {
        try {
            const history = messages.map(m => ({
                role: m.role === 'user' ? 'user' : 'assistant',
                content: m.content
            }));

            const response = await fetch(
                'https://api.groq.com/openai/v1/chat/completions',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${GROQ_API_KEY}`
                    },
                    body: JSON.stringify({
                        model: GROQ_MODEL,
                        messages: [
                            { role: 'system', content: systemPrompt },
                            ...history,
                            { role: 'user', content: userMessage }
                        ],
                        temperature: 0.7,
                        max_tokens: 600
                    })
                }
            );

            const data = await response.json();
            if (data.error) {
                return `Sorry, there was an API error: ${data.error.message || 'Unknown error'}. Please try again.`;
            }
            return data.choices?.[0]?.message?.content || "Sorry, I couldn't process that. Please try again.";
        } catch (error) {
            console.error('Chat error:', error);
            return "Sorry, I'm having trouble connecting. Please try again.";
        }
    };

    const processPathCreatorResponse = (reply) => {
        const pathMatch = reply.match(/\|\|\|PATH_READY\|\|\|(.*?)\|\|\|END\|\|\|/s);
        if (pathMatch) {
            try {
                const pathData = JSON.parse(pathMatch[1]);
                setPathReady(pathData);
                // Remove the JSON marker from displayed message
                const cleanReply = reply.replace(/\|\|\|PATH_READY\|\|\|.*?\|\|\|END\|\|\|/s, '').trim();
                return cleanReply || "Great! I have all the details I need. Click the button below to generate your learning path!";
            } catch (e) {
                console.error('Failed to parse path data:', e);
            }
        }
        return reply;
    };

    const sendMessage = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage = input.trim();
        setInput('');
        setConversations(prev => ({
            ...prev,
            [activeMode]: [...prev[activeMode], { role: 'user', content: userMessage }]
        }));
        setIsLoading(true);
        setShowSuggestions(prev => ({ ...prev, [activeMode]: false }));

        let reply = await sendToGroq(userMessage, mode.systemPrompt);

        if (activeMode === 'pathCreator') {
            reply = processPathCreatorResponse(reply);
        }

        setConversations(prev => ({
            ...prev,
            [activeMode]: [...prev[activeMode], { role: 'assistant', content: reply }]
        }));
        setIsLoading(false);
    };

    const handleSuggestionClick = async (suggestion) => {
        if (isLoading) return;

        setConversations(prev => ({
            ...prev,
            [activeMode]: [...prev[activeMode], { role: 'user', content: suggestion }]
        }));
        setIsLoading(true);
        setShowSuggestions(prev => ({ ...prev, [activeMode]: false }));

        let reply = await sendToGroq(suggestion, mode.systemPrompt);

        if (activeMode === 'pathCreator') {
            reply = processPathCreatorResponse(reply);
        }

        setConversations(prev => ({
            ...prev,
            [activeMode]: [...prev[activeMode], { role: 'assistant', content: reply }]
        }));
        setIsLoading(false);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    const clearChat = () => {
        const defaultMessages = {
            general: [{ role: 'assistant', content: "Chat cleared! How can I help you with your career journey today?" }],
            pathCreator: [{ role: 'assistant', content: "Let's start fresh! 🧭 What would you like to learn?" }],
            research: [{ role: 'assistant', content: "Ready to research! 🔍 What career topic are you curious about?" }]
        };
        setConversations(prev => ({ ...prev, [activeMode]: defaultMessages[activeMode] }));
        setShowSuggestions(prev => ({ ...prev, [activeMode]: true }));
        setPathReady(null);
    };

    const handleGeneratePath = async () => {
        if (!pathReady || isGeneratingPath) return;
        setIsGeneratingPath(true);

        try {
            const result = await learningPathApi.generatePath(pathReady);
            setConversations(prev => ({
                ...prev,
                pathCreator: [...prev.pathCreator, {
                    role: 'assistant',
                    content: `✅ Your learning path "${result.title}" has been generated! Click the button below to view it.`,
                    pathLink: `/learning-path/${result.id}`
                }]
            }));
            setPathReady(null);
        } catch (err) {
            setConversations(prev => ({
                ...prev,
                pathCreator: [...prev.pathCreator, {
                    role: 'assistant',
                    content: "❌ Sorry, I couldn't generate the path right now. Please try again or use the form page."
                }]
            }));
        } finally {
            setIsGeneratingPath(false);
        }
    };

    const handleModeSwitch = (newMode) => {
        setActiveMode(newMode);
        setPathReady(null);
    };

    return (
        <>
            {/* Floating Button */}
            <AnimatePresence>
                {!isOpen && (
                    <motion.button
                        className="chatbot-trigger"
                        onClick={() => setIsOpen(true)}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <MessageCircle size={24} />
                        <span className="trigger-badge">AI</span>
                    </motion.button>
                )}
            </AnimatePresence>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="chatbot-window"
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.9 }}
                        transition={{ type: 'spring', damping: 25 }}
                    >
                        {/* Header */}
                        <div className="chatbot-header">
                            <div className="header-info">
                                <div className="bot-avatar">
                                    <Bot size={20} />
                                </div>
                                <div>
                                    <h3>ORBIT AI</h3>
                                    <span className="status">
                                        <span className="status-dot" />
                                        Online
                                    </span>
                                </div>
                            </div>
                            <div className="chatbot-header-actions">
                                <button onClick={clearChat} title="Clear chat">
                                    <RefreshCw size={16} />
                                </button>
                                <button onClick={() => setIsOpen(false)} title="Close">
                                    <Minimize2 size={16} />
                                </button>
                            </div>
                        </div>

                        {/* Tab Bar */}
                        <div className="chatbot-tabs">
                            {Object.entries(MODES).map(([key, m]) => (
                                <button
                                    key={key}
                                    className={`chatbot-tab ${activeMode === key ? 'active' : ''}`}
                                    onClick={() => handleModeSwitch(key)}
                                >
                                    <span className="tab-icon">{m.icon}</span>
                                    <span className="tab-label">{m.label}</span>
                                </button>
                            ))}
                        </div>

                        {/* Messages */}
                        <div className="chatbot-messages">
                            {messages.map((msg, index) => (
                                <motion.div
                                    key={`${activeMode}-${index}`}
                                    className={`message ${msg.role}`}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index === messages.length - 1 ? 0.1 : 0 }}
                                >
                                    {msg.role === 'assistant' && (
                                        <div className="message-avatar">
                                            <Sparkles size={14} />
                                        </div>
                                    )}
                                    <div className="message-content">
                                        {msg.content.split('\n').map((line, i) => (
                                            <p key={i}>{line}</p>
                                        ))}
                                        {msg.pathLink && (
                                            <button
                                                className="path-link-btn"
                                                onClick={() => {
                                                    navigate(msg.pathLink);
                                                    setIsOpen(false);
                                                }}
                                            >
                                                <ExternalLink size={14} /> View Your Path →
                                            </button>
                                        )}
                                    </div>
                                </motion.div>
                            ))}

                            {/* Path Ready Action */}
                            {activeMode === 'pathCreator' && pathReady && !isGeneratingPath && (
                                <motion.div
                                    className="path-action-card"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                >
                                    <p>Ready to generate your path:</p>
                                    <div className="path-preview">
                                        <span><strong>Topic:</strong> {pathReady.topic}</span>
                                        <span><strong>Goal:</strong> {pathReady.goal}</span>
                                    </div>
                                    <button className="generate-path-btn" onClick={handleGeneratePath}>
                                        <Compass size={16} /> Generate Learning Path
                                    </button>
                                </motion.div>
                            )}

                            {isGeneratingPath && (
                                <motion.div className="path-action-card generating" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                    <div className="generating-spinner" />
                                    <p>Generating your learning path...</p>
                                </motion.div>
                            )}

                            {/* Quick Suggestions */}
                            {showSuggestions[activeMode] && !isLoading && (
                                <motion.div
                                    className="suggestions-container"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                >
                                    <p className="suggestions-label">Quick questions:</p>
                                    <div className="suggestions-grid">
                                        {mode.suggestions.map((suggestion, index) => (
                                            <motion.button
                                                key={index}
                                                className="suggestion-chip"
                                                onClick={() => handleSuggestionClick(suggestion.text)}
                                                whileHover={{ scale: 1.03 }}
                                                whileTap={{ scale: 0.97 }}
                                            >
                                                <span className="chip-icon">{suggestion.icon}</span>
                                                <span>{suggestion.text}</span>
                                            </motion.button>
                                        ))}
                                    </div>
                                </motion.div>
                            )}

                            {isLoading && (
                                <motion.div
                                    className="message assistant"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                >
                                    <div className="message-avatar">
                                        <Sparkles size={14} />
                                    </div>
                                    <div className="message-content typing">
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </div>
                                </motion.div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input */}
                        <div className="chatbot-input">
                            <input
                                ref={inputRef}
                                type="text"
                                placeholder={mode.placeholder}
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={handleKeyPress}
                                disabled={isLoading}
                            />
                            <button
                                onClick={sendMessage}
                                disabled={!input.trim() || isLoading}
                                className={input.trim() ? 'active' : ''}
                            >
                                <Send size={18} />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

export default ChatBot;
