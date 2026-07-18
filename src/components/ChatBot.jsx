import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User, RefreshCw, Sparkles, Minimize2 } from 'lucide-react';
import TranslatedText from './TranslatedText';
import './ChatBot.css';

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY || '';
const GROQ_MODEL = 'llama-3.3-70b-versatile';

const SYSTEM_PROMPT = `You are ORBIT AI, a friendly and helpful career guidance assistant for the ORBIT Career Navigator platform. 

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

You are chatting with a student/professional looking for career guidance.`;

// Quick recommendation suggestions
const quickSuggestions = [
    { text: "Best career for CS grad?", icon: "💼" },
    { text: "MS in USA requirements", icon: "🎓" },
    { text: "Top skills to learn 2025", icon: "🚀" },
    { text: "Resume tips for freshers", icon: "📝" },
    { text: "How to crack interviews?", icon: "🎯" },
    { text: "Salary trends in tech", icon: "💰" }
];

function ChatBot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'assistant', content: "Hi! 👋 I'm ORBIT AI, your career assistant. How can I help you today?" }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showSuggestions, setShowSuggestions] = useState(true);
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    // Scroll to bottom on new message
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    // Focus input when opened
    useEffect(() => {
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 300);
        }
    }, [isOpen]);

    // Core send function using Groq API
    const sendToGroq = async (userMessage) => {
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
                            { role: 'system', content: SYSTEM_PROMPT },
                            ...history,
                            { role: 'user', content: userMessage }
                        ],
                        temperature: 0.7,
                        max_tokens: 500
                    })
                }
            );

            const data = await response.json();
            if (data.error) {
                console.error('Groq API error:', data.error);
                return `Sorry, there was an API error: ${data.error.message || 'Unknown error'}. Please try again.`;
            }
            return data.choices?.[0]?.message?.content || "Sorry, I couldn't process that. Please try again.";
        } catch (error) {
            console.error('Chat error:', error);
            return "Sorry, I'm having trouble connecting. Please try again.";
        }
    };

    // Send message
    const sendMessage = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage = input.trim();
        setInput('');
        setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
        setIsLoading(true);
        setShowSuggestions(false);

        const reply = await sendToGroq(userMessage);
        setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
        setIsLoading(false);
    };

    // Handle suggestion click
    const handleSuggestionClick = async (suggestion) => {
        if (isLoading) return;

        setMessages(prev => [...prev, { role: 'user', content: suggestion }]);
        setIsLoading(true);
        setShowSuggestions(false);

        const reply = await sendToGroq(suggestion);
        setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
        setIsLoading(false);
    };

    // Handle key press
    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    // Clear chat
    const clearChat = () => {
        setMessages([{ role: 'assistant', content: "Chat cleared! How can I help you with your career journey today?" }]);
        setShowSuggestions(true);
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
                                        <TranslatedText>Online</TranslatedText>
                                    </span>
                                </div>
                            </div>
                            <div className="header-actions">
                                <button onClick={clearChat} title="Clear chat">
                                    <RefreshCw size={16} />
                                </button>
                                <button onClick={() => setIsOpen(false)} title="Close">
                                    <Minimize2 size={16} />
                                </button>
                            </div>
                        </div>

                        {/* Messages */}
                        <div className="chatbot-messages">
                            {messages.map((msg, index) => (
                                <motion.div
                                    key={index}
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
                                    </div>
                                </motion.div>
                            ))}

                            {/* Quick Suggestions */}
                            {showSuggestions && !isLoading && (
                                <motion.div
                                    className="suggestions-container"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                >
                                    <p className="suggestions-label"><TranslatedText>Quick questions:</TranslatedText></p>
                                    <div className="suggestions-grid">
                                        {quickSuggestions.map((suggestion, index) => (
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
                                placeholder="Ask about careers, studies..."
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
