import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    HelpCircle, MessageCircle, Mail, Phone, ChevronDown, ChevronUp,
    Book, Video, FileText, ExternalLink, Search, Send, CheckCircle
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import TranslatedText from '../components/TranslatedText';
import './HelpSupportPage.css';

const faqs = [
    {
        category: "Getting Started",
        questions: [
            {
                q: "How do I complete my academic profile?",
                a: "Go to the Academic Profile page from the sidebar and fill in your educational details, interests, and career goals. This helps our AI provide personalized career recommendations."
            },
            {
                q: "What is the Career Personality Quiz?",
                a: "It's a 7-question interactive quiz that analyzes your personality traits and interests to suggest suitable career paths. You can find it under 'Career Quiz' in the sidebar."
            },
            {
                q: "How accurate is the College Predictor?",
                a: "Our predictor uses historical cutoff data from previous years for JEE, NEET, 12th Boards, and CAT exams. While it provides good estimates, actual cutoffs may vary each year."
            }
        ]
    },
    {
        category: "AI Features",
        questions: [
            {
                q: "How does the AI Career Chat work?",
                a: "Our AI Career Chat uses advanced language models to answer your career-related questions. Simply type your question about careers, courses, or job opportunities and get instant guidance."
            },
            {
                q: "What can AI Mock Interview help me with?",
                a: "The AI Mock Interview simulates real interview scenarios for various roles. It generates role-specific questions, evaluates your answers, and provides feedback on strengths and areas to improve."
            },
            {
                q: "How does Skills Gap Analysis work?",
                a: "Enter your target role and current skills. Our AI analyzes the gap between your skills and industry requirements, providing a match percentage and learning recommendations."
            }
        ]
    },
    {
        category: "Courses & Jobs",
        questions: [
            {
                q: "Are the course recommendations free?",
                a: "We recommend courses from various platforms including free and paid options. Each course listing clearly indicates whether it's free or paid along with the price."
            },
            {
                q: "How do I apply for jobs listed on the platform?",
                a: "Each job listing includes a direct link to the original job posting on platforms like LinkedIn, Naukri, or Indeed. Click 'Apply Now' to be redirected to apply directly."
            },
            {
                q: "Can I save courses or jobs for later?",
                a: "Yes! Your selected interests and recommendations are saved locally. You can also use the Goal Tracker to save learning goals and track your progress."
            }
        ]
    },
    {
        category: "Account & Privacy",
        questions: [
            {
                q: "How is my data protected?",
                a: "Your data is encrypted and stored securely. We only use your information to provide personalized recommendations and never share it with third parties without consent."
            },
            {
                q: "Can I delete my account?",
                a: "Yes, you can delete your account from the Settings page. This will permanently remove all your data from our servers within 30 days."
            },
            {
                q: "How do I reset my password?",
                a: "Click on 'Forgot Password' on the login page. Enter your registered email to receive a password reset link."
            }
        ]
    }
];

const resources = [
    { icon: Book, title: "Career Guides", desc: "In-depth guides for various career paths", link: "#" },
    { icon: Video, title: "Video Tutorials", desc: "Watch how to use ORBIT AI features", link: "#" },
    { icon: FileText, title: "Blog Articles", desc: "Tips and insights for career growth", link: "#" }
];

function HelpSupportPage() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [openFaq, setOpenFaq] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
    const [submitted, setSubmitted] = useState(false);

    const toggleFaq = (categoryIdx, questionIdx) => {
        const key = `${categoryIdx}-${questionIdx}`;
        setOpenFaq(openFaq === key ? null : key);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate form submission
        setSubmitted(true);
        setTimeout(() => {
            setContactForm({ name: '', email: '', message: '' });
            setSubmitted(false);
        }, 3000);
    };

    const filteredFaqs = faqs.map(category => ({
        ...category,
        questions: category.questions.filter(
            q => q.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
                q.a.toLowerCase().includes(searchQuery.toLowerCase())
        )
    })).filter(category => category.questions.length > 0);

    return (
        <div className="help-page">
            <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
            <main className={`page-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="page-header"
                >
                    <div className="header-content">
                        <HelpCircle size={32} className="header-icon" />
                        <div>
                            <h1><TranslatedText>Help & Support</TranslatedText></h1>
                            <p><TranslatedText>Find answers, get help, and contact our team</TranslatedText></p>
                        </div>
                    </div>
                </motion.div>

                {/* Search */}
                <div className="search-section glass-card">
                    <Search size={20} />
                    <input
                        type="text"
                        placeholder="Search for help topics..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                <div className="help-content">
                    {/* FAQs */}
                    <section className="faq-section">
                        <h2><TranslatedText>Frequently Asked Questions</TranslatedText></h2>
                        {filteredFaqs.map((category, catIdx) => (
                            <div key={catIdx} className="faq-category">
                                <h3>{category.category}</h3>
                                {category.questions.map((item, qIdx) => (
                                    <motion.div
                                        key={qIdx}
                                        className="faq-item glass-card"
                                        initial={false}
                                    >
                                        <button
                                            className="faq-question"
                                            onClick={() => toggleFaq(catIdx, qIdx)}
                                        >
                                            <span>{item.q}</span>
                                            {openFaq === `${catIdx}-${qIdx}` ?
                                                <ChevronUp size={20} /> :
                                                <ChevronDown size={20} />
                                            }
                                        </button>
                                        <AnimatePresence>
                                            {openFaq === `${catIdx}-${qIdx}` && (
                                                <motion.div
                                                    className="faq-answer"
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: 'auto', opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.2 }}
                                                >
                                                    <p>{item.a}</p>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                ))}
                            </div>
                        ))}
                    </section>

                    {/* Resources & Contact */}
                    <aside className="help-sidebar">
                        {/* Quick Resources */}
                        <div className="resources-section glass-card">
                            <h3><TranslatedText>Quick Resources</TranslatedText></h3>
                            {resources.map((res, idx) => (
                                <a key={idx} href={res.link} className="resource-item">
                                    <res.icon size={20} />
                                    <div>
                                        <span className="resource-title">{res.title}</span>
                                        <span className="resource-desc">{res.desc}</span>
                                    </div>
                                    <ExternalLink size={16} />
                                </a>
                            ))}
                        </div>

                        {/* Contact Info */}
                        <div className="contact-info glass-card">
                            <h3><TranslatedText>Contact Us</TranslatedText></h3>
                            <div className="contact-item">
                                <Mail size={18} />
                                <span>support@orbitai.in</span>
                            </div>
                            <div className="contact-item">
                                <Phone size={18} />
                                <span>+91 1800-123-4567</span>
                            </div>
                            <div className="contact-item">
                                <MessageCircle size={18} />
                                <span><TranslatedText>Live chat: 9 AM - 6 PM IST</TranslatedText></span>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="contact-form glass-card">
                            <h3><TranslatedText>Send us a Message</TranslatedText></h3>
                            {submitted ? (
                                <div className="success-message">
                                    <CheckCircle size={32} />
                                    <p><TranslatedText>Message sent successfully! We'll get back to you soon.</TranslatedText></p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit}>
                                    <input
                                        type="text"
                                        placeholder="Your Name"
                                        value={contactForm.name}
                                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                                        required
                                    />
                                    <input
                                        type="email"
                                        placeholder="Your Email"
                                        value={contactForm.email}
                                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                                        required
                                    />
                                    <textarea
                                        placeholder="How can we help you?"
                                        value={contactForm.message}
                                        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                                        rows={4}
                                        required
                                    />
                                    <button type="submit" className="btn btn-primary">
                                        <Send size={16} /> <TranslatedText>Send Message</TranslatedText>
                                    </button>
                                </form>
                            )}
                        </div>
                    </aside>
                </div>
            </main>
        </div>
    );
}

export default HelpSupportPage;
