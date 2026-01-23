import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { LineChart, TrendingUp, TrendingDown, Briefcase, Users, DollarSign, MapPin, Loader, RefreshCw, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import './MarketTrendsPage.css';

const GEMINI_API_KEY = 'AIzaSyAYBPhO3Xm4-ml4My0g_Y0mk3qfFxhqJpM';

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
        overview: "Healthcare industry is experiencing digital transformation with telemedicine and health-tech startups driving growth. Post-pandemic investments continue to fuel expansion.",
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
        predictions: [
            "Telemedicine adoption to double by end of year",
            "AI-powered diagnostics will see 40% growth",
            "Healthcare IT spending to increase significantly"
        ]
    },
    'Finance': {
        overview: "FinTech revolution is transforming traditional banking with digital payments and blockchain adoption leading the change. Investment in financial technology continues at record levels.",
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
        predictions: [
            "Digital lending to grow 25% in the next year",
            "Crypto regulations will open new job opportunities",
            "ESG investing roles to see significant demand"
        ]
    },
    'E-commerce': {
        overview: "E-commerce continues explosive growth with quick commerce and D2C brands expanding rapidly. Logistics and supply chain roles are in high demand.",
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
        predictions: [
            "Quick commerce to create 50,000+ new jobs",
            "D2C brands hiring to increase 35%",
            "AI-powered personalization roles in demand"
        ]
    },
    'Education': {
        overview: "EdTech sector is stabilizing after rapid growth with focus on quality content and hybrid learning models. Skill-based learning platforms are gaining traction.",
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
        predictions: [
            "Hybrid learning models to become standard",
            "AI tutoring platforms to grow 40%",
            "Corporate upskilling budgets increasing"
        ]
    },
    'Manufacturing': {
        overview: "Manufacturing sector is undergoing Industry 4.0 transformation with automation and IoT adoption. Make in India initiatives are driving new investments.",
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
        predictions: [
            "Smart factory investments to double",
            "EV manufacturing jobs to surge",
            "Automation roles to grow 30%"
        ]
    },
    'Consulting': {
        overview: "Consulting sector sees strong demand for digital transformation and strategy roles. Big 4 and boutique firms are actively hiring for specialized practices.",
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
        predictions: [
            "ESG consulting to see 50% growth",
            "AI consulting practices expanding rapidly",
            "Remote consulting engagements increasing"
        ]
    },
    'Media & Entertainment': {
        overview: "OTT platforms and gaming industry are driving growth in media sector. Content creation and digital marketing roles are in high demand.",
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
        predictions: [
            "Gaming industry to create 30,000+ jobs",
            "Short-form content roles to surge",
            "Regional content demand increasing"
        ]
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
        // First set static data immediately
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
        {"title": "Role Name", "demand": "High/Medium", "avgSalary": "₹X LPA", "growth": "+X%"},
        {"title": "Role Name", "demand": "High/Medium", "avgSalary": "₹X LPA", "growth": "+X%"},
        {"title": "Role Name", "demand": "High/Medium", "avgSalary": "₹X LPA", "growth": "+X%"},
        {"title": "Role Name", "demand": "High/Medium", "avgSalary": "₹X LPA", "growth": "+X%"},
        {"title": "Role Name", "demand": "High/Medium", "avgSalary": "₹X LPA", "growth": "+X%"}
    ],
    "emergingSkills": ["Skill1", "Skill2", "Skill3", "Skill4", "Skill5"],
    "predictions": [
        "Prediction 1 for next 6-12 months",
        "Prediction 2 for next 6-12 months",
        "Prediction 3 for next 6-12 months"
    ]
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
            // Keep static data on error
        }
        setLoading(false);
    };

    useEffect(() => {
        // Set static data immediately, then try to fetch AI data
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
                            <h2>Market Trends Locked</h2>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
                                Complete your academic profile to access live market insights and industry trends.
                            </p>
                            <button className="btn btn-primary" onClick={() => navigate('/academic-profile')}>
                                Complete Profile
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
                            <h1>Market Trends Live</h1>
                            <p>Real-time job market insights powered by AI</p>
                        </div>
                    </div>
                    {lastUpdated && (
                        <div className="last-updated">
                            Last updated: {lastUpdated.toLocaleTimeString()}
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
                            {ind}
                        </button>
                    ))}
                </div>

                {loading ? (
                    <div className="loading-state">
                        <Loader size={48} className="spinning" />
                        <p>Fetching latest market trends...</p>
                    </div>
                ) : trends ? (
                    <div className="trends-content">
                        {/* Overview Section */}
                        <motion.div
                            className="overview-section glass-card"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <h2>{selectedIndustry} Industry Overview</h2>
                            <p className="overview-text">{trends.overview}</p>
                            <div className="stats-grid">
                                <div className="stat-card">
                                    <div className={`stat-icon ${trends.growthStatus}`}>
                                        {trends.growthStatus === 'positive' ? <TrendingUp size={24} /> : <TrendingDown size={24} />}
                                    </div>
                                    <div>
                                        <span className="stat-label">Growth</span>
                                        <span className={`stat-value ${trends.growthStatus}`}>{trends.growth}</span>
                                    </div>
                                </div>
                                <div className="stat-card">
                                    <div className="stat-icon neutral"><DollarSign size={24} /></div>
                                    <div>
                                        <span className="stat-label">Avg Salary</span>
                                        <span className="stat-value">{trends.avgSalary}</span>
                                    </div>
                                </div>
                                <div className="stat-card">
                                    <div className="stat-icon neutral"><Briefcase size={24} /></div>
                                    <div>
                                        <span className="stat-label">Open Positions</span>
                                        <span className="stat-value">{trends.openPositions}</span>
                                    </div>
                                </div>
                                <div className="stat-card">
                                    <div className="stat-icon neutral"><MapPin size={24} /></div>
                                    <div>
                                        <span className="stat-label">Top Locations</span>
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
                            <h3><Users size={20} /> Hot Roles in Demand</h3>
                            <div className="roles-table">
                                <div className="table-header">
                                    <span>Role</span>
                                    <span>Demand</span>
                                    <span>Avg Salary</span>
                                    <span>Growth</span>
                                </div>
                                {trends.hotRoles?.map((role, i) => (
                                    <div key={i} className="table-row">
                                        <span className="role-title">{role.title}</span>
                                        <span className={`demand ${role.demand?.toLowerCase()}`}>{role.demand}</span>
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
                                <h3>🔥 Emerging Skills</h3>
                                <div className="skills-list">
                                    {trends.emergingSkills?.map((skill, i) => (
                                        <span key={i} className="skill-tag">{skill}</span>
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
                                <h3>📈 Market Predictions</h3>
                                <ul className="predictions-list">
                                    {trends.predictions?.map((pred, i) => (
                                        <li key={i}>{pred}</li>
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
