import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Users, Star, Briefcase, MapPin, Clock, MessageCircle, Award, Filter, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import TranslatedText from '../components/TranslatedText';
import './MentorProfilesPage.css';

const mentorsData = [
    {
        id: 1,
        name: 'Dr. Priya Sharma',
        title: 'Senior Data Scientist',
        company: 'Google',
        location: 'Bangalore, India',
        expertise: ['Machine Learning', 'AI', 'Data Analytics'],
        experience: '12+ years',
        rating: 4.9,
        reviews: 156,
        availability: 'Available',
        bio: 'Former IIT Delhi professor with expertise in AI/ML. Helped 500+ students transition into tech careers.',
        image: 'https://randomuser.me/api/portraits/women/44.jpg',
        category: 'Technology'
    },
    {
        id: 2,
        name: 'Rajesh Kumar',
        title: 'Investment Banking Director',
        company: 'Goldman Sachs',
        location: 'Mumbai, India',
        expertise: ['Finance', 'Investment Banking', 'M&A'],
        experience: '15+ years',
        rating: 4.8,
        reviews: 98,
        availability: 'Limited',
        bio: 'IIM Ahmedabad alumnus. Specializes in guiding students for finance and consulting careers.',
        image: 'https://randomuser.me/api/portraits/men/32.jpg',
        category: 'Finance'
    },
    {
        id: 3,
        name: 'Ananya Reddy',
        title: 'Product Manager',
        company: 'Microsoft',
        location: 'Hyderabad, India',
        expertise: ['Product Management', 'UX', 'Agile'],
        experience: '8+ years',
        rating: 4.7,
        reviews: 124,
        availability: 'Available',
        bio: 'Passionate about helping students break into product management. Ex-Amazon, Ex-Flipkart.',
        image: 'https://randomuser.me/api/portraits/women/68.jpg',
        category: 'Technology'
    },
    {
        id: 4,
        name: 'Dr. Vikram Singh',
        title: 'Chief Medical Officer',
        company: 'Apollo Hospitals',
        location: 'Delhi, India',
        expertise: ['Medicine', 'Healthcare', 'Research'],
        experience: '20+ years',
        rating: 4.9,
        reviews: 87,
        availability: 'Limited',
        bio: 'AIIMS graduate with expertise in medical education and career guidance for aspiring doctors.',
        image: 'https://randomuser.me/api/portraits/men/52.jpg',
        category: 'Healthcare'
    },
    {
        id: 5,
        name: 'Meera Patel',
        title: 'Creative Director',
        company: 'Ogilvy',
        location: 'Mumbai, India',
        expertise: ['Design', 'Branding', 'Creative Strategy'],
        experience: '10+ years',
        rating: 4.6,
        reviews: 73,
        availability: 'Available',
        bio: 'Award-winning designer helping students build portfolios and land creative roles.',
        image: 'https://randomuser.me/api/portraits/women/29.jpg',
        category: 'Creative'
    },
    {
        id: 6,
        name: 'Arjun Mehta',
        title: 'Senior Software Engineer',
        company: 'Amazon',
        location: 'Bangalore, India',
        expertise: ['Full Stack', 'System Design', 'DSA'],
        experience: '7+ years',
        rating: 4.8,
        reviews: 201,
        availability: 'Available',
        bio: 'Expert in cracking FAANG interviews. Helped 300+ students get their dream tech jobs.',
        image: 'https://randomuser.me/api/portraits/men/75.jpg',
        category: 'Technology'
    }
];

const categories = ['All', 'Technology', 'Finance', 'Healthcare', 'Creative'];

function MentorProfilesPage() {
    const { profileCompleted } = useAuth();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedMentor, setSelectedMentor] = useState(null);

    const filteredMentors = selectedCategory === 'All'
        ? mentorsData
        : mentorsData.filter(m => m.category === selectedCategory);

    // Lock check
    if (!profileCompleted) {
        return (
            <div className="mentor-page">
                <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
                <main className={`page-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>
                    <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
                        <motion.div
                            className="locked-card glass-card"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            style={{ textAlign: 'center', padding: '60px 40px', maxWidth: '500px' }}
                        >
                            <Lock size={64} style={{ color: 'var(--orange-400)', marginBottom: '24px' }} />
                            <h2><TranslatedText>Mentors Locked</TranslatedText></h2>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
                                <TranslatedText>Complete your academic profile to connect with industry mentors and get personalized guidance.</TranslatedText>
                            </p>
                            <button className="btn btn-primary" onClick={() => navigate('/academic-profile')}>
                                <TranslatedText>Complete Profile</TranslatedText>
                            </button>
                        </motion.div>
                    </div>
                </main>
            </div>
        );
    }

    return (
        <div className="mentor-page">
            <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
            <main className={`page-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="page-header"
                >
                    <div className="header-content">
                        <Users size={32} className="header-icon" />
                        <div>
                            <h1><TranslatedText>Find Your Mentor</TranslatedText></h1>
                            <p><TranslatedText>Connect with industry experts to guide your career journey</TranslatedText></p>
                        </div>
                    </div>
                </motion.div>

                {/* Category Filter */}
                <div className="category-filter glass-card">
                    <Filter size={18} />
                    <span><TranslatedText>Filter by</TranslatedText>:</span>
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                            onClick={() => setSelectedCategory(cat)}
                        >
                            <TranslatedText>{cat}</TranslatedText>
                        </button>
                    ))}
                </div>

                {/* Mentors Grid */}
                <div className="mentors-grid">
                    {filteredMentors.map((mentor, index) => (
                        <motion.div
                            key={mentor.id}
                            className="mentor-card glass-card"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            onClick={() => setSelectedMentor(mentor)}
                        >
                            <div className="mentor-header">
                                <img src={mentor.image} alt={mentor.name} className="mentor-avatar" />
                                <span className={`availability ${mentor.availability.toLowerCase()}`}>
                                    <TranslatedText>{mentor.availability}</TranslatedText>
                                </span>
                            </div>
                            <div className="mentor-info">
                                <h3>{mentor.name}</h3>
                                <p className="mentor-title"><TranslatedText>{mentor.title}</TranslatedText></p>
                                <p className="mentor-company">
                                    <Briefcase size={14} /> {mentor.company}
                                </p>
                                <p className="mentor-location">
                                    <MapPin size={14} /> {mentor.location}
                                </p>
                            </div>
                            <div className="mentor-expertise">
                                {mentor.expertise.map(skill => (
                                    <span key={skill} className="skill-tag"><TranslatedText>{skill}</TranslatedText></span>
                                ))}
                            </div>
                            <div className="mentor-stats">
                                <div className="stat">
                                    <Star size={16} className="star-icon" />
                                    <span>{mentor.rating}</span>
                                </div>
                                <div className="stat">
                                    <MessageCircle size={16} />
                                    <span>{mentor.reviews} <TranslatedText>reviews</TranslatedText></span>
                                </div>
                                <div className="stat">
                                    <Clock size={16} />
                                    <span>{mentor.experience}</span>
                                </div>
                            </div>
                            <button className="connect-btn btn-primary">
                                <TranslatedText>Connect with Mentor</TranslatedText>
                            </button>
                        </motion.div>
                    ))}
                </div>

                {/* Mentor Detail Modal */}
                {selectedMentor && (
                    <div className="modal-overlay" onClick={() => setSelectedMentor(null)}>
                        <motion.div
                            className="mentor-modal glass-card"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            onClick={e => e.stopPropagation()}
                        >
                            <button className="close-btn" onClick={() => setSelectedMentor(null)}>×</button>
                            <div className="modal-header">
                                <img src={selectedMentor.image} alt={selectedMentor.name} />
                                <div>
                                    <h2>{selectedMentor.name}</h2>
                                    <p className="title"><TranslatedText>{selectedMentor.title}</TranslatedText> <TranslatedText>at</TranslatedText> {selectedMentor.company}</p>
                                    <div className="rating">
                                        <Star size={18} className="star-icon" />
                                        <span>{selectedMentor.rating} ({selectedMentor.reviews} <TranslatedText>reviews</TranslatedText>)</span>
                                    </div>
                                </div>
                            </div>
                            <div className="modal-body">
                                <div className="section">
                                    <h4><Award size={18} /> <TranslatedText>About</TranslatedText></h4>
                                    <p><TranslatedText>{selectedMentor.bio}</TranslatedText></p>
                                </div>
                                <div className="section">
                                    <h4><Briefcase size={18} /> <TranslatedText>Expertise</TranslatedText></h4>
                                    <div className="expertise-tags">
                                        {selectedMentor.expertise.map(skill => (
                                            <span key={skill} className="skill-tag"><TranslatedText>{skill}</TranslatedText></span>
                                        ))}
                                    </div>
                                </div>
                                <div className="section">
                                    <h4><Clock size={18} /> <TranslatedText>Experience</TranslatedText></h4>
                                    <p>{selectedMentor.experience} <TranslatedText>in the industry</TranslatedText></p>
                                </div>
                            </div>
                            <div className="modal-actions">
                                <button className="btn-primary"><TranslatedText>Schedule a Session</TranslatedText></button>
                                <button className="btn-secondary"><TranslatedText>Send Message</TranslatedText></button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </main>
        </div>
    );
}

export default MentorProfilesPage;
