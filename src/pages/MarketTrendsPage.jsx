import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { LineChart, TrendingUp, TrendingDown, Briefcase, Users, DollarSign, MapPin, Loader, RefreshCw, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import TranslatedText from '../components/TranslatedText';
import './MarketTrendsPage.css';

const GEMINI_API_KEY = 'AIzaSyDXKdtKKTVaDGF4n0q6Ad8u-s2tbuqjXIQ';

const industries = [
    'Technology', 'Healthcare', 'Finance', 'E-commerce',
    'Education', 'Manufacturing', 'Consulting', 'Media & Entertainment'
];

const staticTrendsData = {
    'Technology': {
        overview: "The Technology sector in India continues to show robust growth with strong demand for AI/ML and cloud computing skills. Major tech hubs are expanding their workforce significantly.",
        growth: "+15%",
        growthStatus: "positive",
        avgSalary: "₹12-25 LPA",
        openPositions: "45,000+",
        topLocations: ["Bangalore", "Hyderabad", "Pune"],
        hotRoles: [
            { title: "AI/ML Engineer", demand: "High", avgSalary: "₹18 LPA", growth: "+35%" },
            { title: "Full Stack Developer", demand: "High", avgSalary: "₹14 LPA", growth: "+22%" },
            { title: "DevOps Engineer", demand: "High", avgSalary: "₹16 LPA", growth: "+28%" },
            { title: "Data Scientist", demand: "High", avgSalary: "₹15 LPA", growth: "+25%" },
            { title: "Cloud Architect", demand: "Medium", avgSalary: "₹22 LPA", growth: "+20%" }
        ],
        emergingSkills: ["Generative AI", "Kubernetes", "React/Next.js", "Python", "AWS/Azure"],
        predictions: [
            "AI integration will become mandatory for most roles",
            "Remote work opportunities to increase by 30%",
            "Startup hiring to accelerate in Q2 2024"
        ]
    },
    'Healthcare': {
        overview: "Healthcare industry is experiencing digital transformation with telemedicine and health-tech startups driving growth.",
        growth: "+12%",
        growthStatus: "positive",
        avgSalary: "₹8-18 LPA",
        openPositions: "25,000+",
        topLocations: ["Delhi", "Mumbai", "Chennai"],
        hotRoles: [
            { title: "Healthcare Data Analyst", demand: "High", avgSalary: "₹12 LPA", growth: "+30%" },
            { title: "Clinical Research Associate", demand: "High", avgSalary: "₹8 LPA", growth: "+18%" },
            { title: "Health IT Specialist", demand: "Medium", avgSalary: "₹10 LPA", growth: "+22%" },
            { title: "Medical Coder", demand: "High", avgSalary: "₹6 LPA", growth: "+15%" },
            { title: "Biomedical Engineer", demand: "Medium", avgSalary: "₹9 LPA", growth: "+12%" }
        ],
        emergingSkills: ["Health Informatics", "Telemedicine", "AI Diagnostics", "EMR Systems", "Clinical Data Management"],
        predictions: ["Telemedicine adoption to double", "AI diagnostics will see 40% growth", "Healthcare IT spending increasing"]
    },
    'Finance': {
        overview: "FinTech revolution is transforming traditional banking with digital payments and blockchain adoption.",
        growth: "+18%",
        growthStatus: "positive",
        avgSalary: "₹10-30 LPA",
        openPositions: "35,000+",
        topLocations: ["Mumbai", "Bangalore", "Gurgaon"],
        hotRoles: [
            { title: "FinTech Product Manager", demand: "High", avgSalary: "₹25 LPA", growth: "+28%" },
            { title: "Risk Analyst", demand: "High", avgSalary: "₹12 LPA", growth: "+20%" },
            { title: "Blockchain Developer", demand: "Medium", avgSalary: "₹18 LPA", growth: "+35%" },
            { title: "Investment Banker", demand: "High", avgSalary: "₹22 LPA", growth: "+15%" },
            { title: "Quantitative Analyst", demand: "Medium", avgSalary: "₹20 LPA", growth: "+18%" }
        ],
        emergingSkills: ["Blockchain", "Python for Finance", "Risk Modeling", "RegTech", "Digital Payments"],
        predictions: ["Digital lending to grow 25%", "Crypto regulations opening jobs", "ESG investing demand rising"]
    },
    'E-commerce': {
        overview: "E-commerce continues explosive growth with quick commerce and D2C brands expanding rapidly.",
        growth: "+22%",
        growthStatus: "positive",
        avgSalary: "₹8-20 LPA",
        openPositions: "40,000+",
        topLocations: ["Bangalore", "Delhi NCR", "Mumbai"],
        hotRoles: [
            { title: "Product Manager", demand: "High", avgSalary: "₹18 LPA", growth: "+25%" },
            { title: "Supply Chain Manager", demand: "High", avgSalary: "₹14 LPA", growth: "+20%" },
            { title: "Growth Marketing Manager", demand: "High", avgSalary: "₹12 LPA", growth: "+30%" },
            { title: "UX Designer", demand: "High", avgSalary: "₹10 LPA", growth: "+22%" },
            { title: "Data Analyst", demand: "Medium", avgSalary: "₹9 LPA", growth: "+18%" }
        ],
        emergingSkills: ["Growth Hacking", "Supply Chain Analytics", "Conversion Optimization", "Performance Marketing", "Customer Analytics"],
        predictions: ["Quick commerce creating 50,000+ jobs", "D2C hiring to increase 35%", "AI personalization in demand"]
    },
    'Education': {
        overview: "EdTech sector is stabilizing with focus on quality content and hybrid learning models.",
        growth: "+10%",
        growthStatus: "positive",
        avgSalary: "₹6-15 LPA",
        openPositions: "18,000+",
        topLocations: ["Bangalore", "Delhi", "Hyderabad"],
        hotRoles: [
            { title: "Instructional Designer", demand: "High", avgSalary: "₹8 LPA", growth: "+20%" },
            { title: "EdTech Product Manager", demand: "High", avgSalary: "₹14 LPA", growth: "+18%" },
            { title: "Content Developer", demand: "Medium", avgSalary: "₹6 LPA", growth: "+15%" },
            { title: "Learning Experience Designer", demand: "Medium", avgSalary: "₹10 LPA", growth: "+22%" },
            { title: "Academic Counselor", demand: "High", avgSalary: "₹5 LPA", growth: "+12%" }
        ],
        emergingSkills: ["LMS Platforms", "Video Production", "Gamification", "AI Tutoring", "Adaptive Learning"],
        predictions: ["Hybrid learning becoming standard", "AI tutoring platforms growing 40%", "Corporate upskilling increasing"]
    },
    'Manufacturing': {
        overview: "Manufacturing sector undergoing Industry 4.0 transformation with automation and IoT adoption.",
        growth: "+8%",
        growthStatus: "positive",
        avgSalary: "₹6-18 LPA",
        openPositions: "30,000+",
        topLocations: ["Chennai", "Pune", "Ahmedabad"],
        hotRoles: [
            { title: "Industrial IoT Engineer", demand: "High", avgSalary: "₹12 LPA", growth: "+25%" },
            { title: "Automation Engineer", demand: "High", avgSalary: "₹10 LPA", growth: "+20%" },
            { title: "Quality Manager", demand: "Medium", avgSalary: "₹14 LPA", growth: "+12%" },
            { title: "Supply Chain Analyst", demand: "High", avgSalary: "₹9 LPA", growth: "+18%" },
            { title: "Production Manager", demand: "Medium", avgSalary: "₹15 LPA", growth: "+10%" }
        ],
        emergingSkills: ["Industry 4.0", "PLC Programming", "Robotics", "Six Sigma", "ERP Systems"],
        predictions: ["Smart factory investments doubling", "EV manufacturing jobs surging", "Automation roles growing 30%"]
    },
    'Consulting': {
        overview: "Consulting sector sees strong demand for digital transformation and strategy roles.",
        growth: "+14%",
        growthStatus: "positive",
        avgSalary: "₹12-35 LPA",
        openPositions: "20,000+",
        topLocations: ["Mumbai", "Delhi NCR", "Bangalore"],
        hotRoles: [
            { title: "Management Consultant", demand: "High", avgSalary: "₹18 LPA", growth: "+18%" },
            { title: "Digital Transformation Lead", demand: "High", avgSalary: "₹25 LPA", growth: "+25%" },
            { title: "Strategy Analyst", demand: "High", avgSalary: "₹14 LPA", growth: "+20%" },
            { title: "Technology Consultant", demand: "High", avgSalary: "₹16 LPA", growth: "+22%" },
            { title: "Business Analyst", demand: "Medium", avgSalary: "₹10 LPA", growth: "+15%" }
        ],
        emergingSkills: ["Digital Strategy", "Change Management", "Data Analytics", "Agile Consulting", "ESG Advisory"],
        predictions: ["ESG consulting seeing 50% growth", "AI consulting expanding rapidly", "Remote consulting increasing"]
    },
    'Media & Entertainment': {
        overview: "OTT platforms and gaming industry are driving growth in media sector.",
        growth: "+20%",
        growthStatus: "positive",
        avgSalary: "₹6-20 LPA",
        openPositions: "22,000+",
        topLocations: ["Mumbai", "Bangalore", "Hyderabad"],
        hotRoles: [
            { title: "Content Producer", demand: "High", avgSalary: "₹12 LPA", growth: "+25%" },
            { title: "Game Developer", demand: "High", avgSalary: "₹10 LPA", growth: "+30%" },
            { title: "Video Editor", demand: "High", avgSalary: "₹6 LPA", growth: "+20%" },
            { title: "Social Media Manager", demand: "Medium", avgSalary: "₹8 LPA", growth: "+22%" },
            { title: "VFX Artist", demand: "Medium", avgSalary: "₹9 LPA", growth: "+18%" }
        ],
        emergingSkills: ["Video Production", "Unity/Unreal", "Motion Graphics", "Influencer Marketing", "AR/VR Content"],
        predictions: ["Gaming creating 30,000+ jobs", "Short-form content roles surging", "Regional content demand increasing"]
    }
};

function MarketTrendsPage() {
    const { profileCompleted } = useAuth();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [selectedIndustry, setSelectedIndustry] = useState('Technology');
    const [trends, setTrends] = useState(staticTrendsData['Technology']);
    const [loading, setLoading] = useState(false);
    const [lastUpdated, setLastUpdated] = useState(new Date());
    const [isAIData, setIsAIData] = useState(false);

    const fetchTrends = async (industry) => {
        setLoading(true);
        setTrends(staticTrendsData[industry] || staticTrendsData['Technology']);
        setLastUpdated(new Date());
        setIsAIData(false);

        try {
            const response = await fetch(
                `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        contents: [{
                            parts: [{
                                text: `Provide current job market trends for the ${industry} industry in India. Return a JSON object with exactly this structure (no markdown, just pure JSON):
{
    "overview": "2-3 sentence summary of the current market state",
    "growth": "+X%" or "-X%",
    "growthStatus": "positive" or "negative",
    "avgSalary": "₹X-Y LPA",
    "openPositions": "X,XXX+",
    "topLocations": ["City1", "City2", "City3"],
    "hotRoles": [
        {"title": "Role Name", "demand": "High/Medium", "avgSalary": "₹X LPA", "growth": "+X%"}
    ],
    "emergingSkills": ["Skill1", "Skill2", "Skill3", "Skill4", "Skill5"],
    "predictions": ["Prediction 1", "Prediction 2", "Prediction 3"]
}`
                            }]
                        }],
                        generationConfig: { temperature: 0.7, maxOutputTokens: 1500 }
                    })
                }
            );
            const data = await response.json();
            const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
            const jsonMatch = text.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                setTrends(JSON.parse(jsonMatch[0]));
                setLastUpdated(new Date());
                setIsAIData(true);
            }
        } catch (error) {
            console.error('Error fetching trends:', error);
        }
        setLoading(false);
    };

    useEffect(() => {
        setTrends(staticTrendsData[selectedIndustry] || staticTrendsData['Technology']);
        setLastUpdated(new Date());
        fetchTrends(selectedIndustry);
    }, [selectedIndustry]);

    // Lock check
    if (!profileCompleted) {
        return (
            <div className="trends-page">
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
                            <h2><TranslatedText>Market Trends Locked</TranslatedText></h2>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
                                <TranslatedText>Complete your academic profile to access live market insights and industry trends.</TranslatedText>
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
        <div className="trends-page">
            <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
            <main className={`page-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="page-header"
                >
                    <div className="header-content">
                        <LineChart size={32} className="header-icon" />
                        <div>
                            <h1><TranslatedText>Market Trends Live</TranslatedText></h1>
                            <p><TranslatedText>Real-time job market insights powered by AI</TranslatedText></p>
                        </div>
                    </div>
                    {lastUpdated && (
                        <div className="last-updated">
                            <TranslatedText>Last updated</TranslatedText>: {lastUpdated.toLocaleTimeString()}
                            <button className="refresh-btn" onClick={() => fetchTrends(selectedIndustry)} disabled={loading}>
                                <RefreshCw size={16} className={loading ? 'spinning' : ''} />
                            </button>
                        </div>
                    )}
                </motion.div>

                {/* Industry Selector */}
                <div className="industry-selector glass-card">
                    {industries.map(ind => (
                        <button
                            key={ind}
                            className={`industry-btn ${selectedIndustry === ind ? 'active' : ''}`}
                            onClick={() => setSelectedIndustry(ind)}
                        >
                            <TranslatedText>{ind}</TranslatedText>
                        </button>
                    ))}
                </div>

                {loading ? (
                    <div className="loading-state">
                        <Loader size={48} className="spinning" />
                        <p><TranslatedText>Fetching latest market trends...</TranslatedText></p>
                    </div>
                ) : trends ? (
                    <div className="trends-content">
                        {/* Overview Section */}
                        <motion.div
                            className="overview-section glass-card"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <h2><TranslatedText>{selectedIndustry} Industry Overview</TranslatedText></h2>
                            <p className="overview-text"><TranslatedText>{trends.overview}</TranslatedText></p>
                            <div className="stats-grid">
                                <div className="stat-card">
                                    <div className={`stat-icon ${trends.growthStatus}`}>
                                        {trends.growthStatus === 'positive' ? <TrendingUp size={24} /> : <TrendingDown size={24} />}
                                    </div>
                                    <div>
                                        <span className="stat-label"><TranslatedText>Growth</TranslatedText></span>
                                        <span className={`stat-value ${trends.growthStatus}`}>{trends.growth}</span>
                                    </div>
                                </div>
                                <div className="stat-card">
                                    <div className="stat-icon neutral"><DollarSign size={24} /></div>
                                    <div>
                                        <span className="stat-label"><TranslatedText>Avg Salary</TranslatedText></span>
                                        <span className="stat-value">{trends.avgSalary}</span>
                                    </div>
                                </div>
                                <div className="stat-card">
                                    <div className="stat-icon neutral"><Briefcase size={24} /></div>
                                    <div>
                                        <span className="stat-label"><TranslatedText>Open Positions</TranslatedText></span>
                                        <span className="stat-value">{trends.openPositions}</span>
                                    </div>
                                </div>
                                <div className="stat-card">
                                    <div className="stat-icon neutral"><MapPin size={24} /></div>
                                    <div>
                                        <span className="stat-label"><TranslatedText>Top Locations</TranslatedText></span>
                                        <span className="stat-value locations">{trends.topLocations?.join(', ')}</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Hot Roles */}
                        <motion.div
                            className="hot-roles-section glass-card"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                        >
                            <h3><Users size={20} /> <TranslatedText>Hot Roles in Demand</TranslatedText></h3>
                            <div className="roles-table">
                                <div className="table-header">
                                    <span><TranslatedText>Role</TranslatedText></span>
                                    <span><TranslatedText>Demand</TranslatedText></span>
                                    <span><TranslatedText>Avg Salary</TranslatedText></span>
                                    <span><TranslatedText>Growth</TranslatedText></span>
                                </div>
                                {trends.hotRoles?.map((role, i) => (
                                    <div key={i} className="table-row">
                                        <span className="role-title"><TranslatedText>{role.title}</TranslatedText></span>
                                        <span className={`demand ${role.demand?.toLowerCase()}`}><TranslatedText>{role.demand}</TranslatedText></span>
                                        <span>{role.avgSalary}</span>
                                        <span className="growth positive">{role.growth}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        <div className="bottom-grid">
                            {/* Emerging Skills */}
                            <motion.div
                                className="skills-section glass-card"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                            >
                                <h3>🔥 <TranslatedText>Emerging Skills</TranslatedText></h3>
                                <div className="skills-list">
                                    {trends.emergingSkills?.map((skill, i) => (
                                        <span key={i} className="skill-tag"><TranslatedText>{skill}</TranslatedText></span>
                                    ))}
                                </div>
                            </motion.div>

                            {/* Predictions */}
                            <motion.div
                                className="predictions-section glass-card"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                            >
                                <h3>📈 <TranslatedText>Market Predictions</TranslatedText></h3>
                                <ul className="predictions-list">
                                    {trends.predictions?.map((pred, i) => (
                                        <li key={i}><TranslatedText>{pred}</TranslatedText></li>
                                    ))}
                                </ul>
                            </motion.div>
                        </div>
                    </div>
                ) : null}
            </main>
        </div>
    );
}

export default MarketTrendsPage;
