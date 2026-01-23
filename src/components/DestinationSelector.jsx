import { useState } from 'react';
import { motion } from 'framer-motion';
import { Target, TrendingUp, Briefcase, ChevronRight, Search } from 'lucide-react';
import './DestinationSelector.css';

const CAREER_DESTINATIONS = [
    {
        category: 'Software Development',
        roles: [
            { id: 'frontend', title: 'Frontend Developer', demand: 'High', growth: '+22%' },
            { id: 'backend', title: 'Backend Developer', demand: 'High', growth: '+20%' },
            { id: 'fullstack', title: 'Full Stack Developer', demand: 'Very High', growth: '+25%' },
            { id: 'mobile', title: 'Mobile Developer', demand: 'High', growth: '+18%' },
        ]
    },
    {
        category: 'Data & AI',
        roles: [
            { id: 'data-scientist', title: 'Data Scientist', demand: 'Very High', growth: '+35%' },
            { id: 'ml-engineer', title: 'ML Engineer', demand: 'Very High', growth: '+40%' },
            { id: 'data-engineer', title: 'Data Engineer', demand: 'High', growth: '+28%' },
            { id: 'ai-researcher', title: 'AI Researcher', demand: 'High', growth: '+32%' },
        ]
    },
    {
        category: 'Cloud & DevOps',
        roles: [
            { id: 'devops', title: 'DevOps Engineer', demand: 'Very High', growth: '+30%' },
            { id: 'cloud-architect', title: 'Cloud Architect', demand: 'High', growth: '+26%' },
            { id: 'sre', title: 'Site Reliability Engineer', demand: 'High', growth: '+24%' },
            { id: 'platform-engineer', title: 'Platform Engineer', demand: 'High', growth: '+28%' },
        ]
    },
    {
        category: 'Specialized Roles',
        roles: [
            { id: 'cybersecurity', title: 'Security Engineer', demand: 'Very High', growth: '+33%' },
            { id: 'blockchain', title: 'Blockchain Developer', demand: 'Medium', growth: '+15%' },
            { id: 'game-dev', title: 'Game Developer', demand: 'Medium', growth: '+12%' },
            { id: 'embedded', title: 'Embedded Systems Engineer', demand: 'Medium', growth: '+10%' },
        ]
    }
];

function DestinationSelector({ onSelect, selectedRole }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [expandedCategory, setExpandedCategory] = useState(CAREER_DESTINATIONS[0].category);

    const filteredDestinations = CAREER_DESTINATIONS.map(cat => ({
        ...cat,
        roles: cat.roles.filter(role =>
            role.title.toLowerCase().includes(searchQuery.toLowerCase())
        )
    })).filter(cat => cat.roles.length > 0);

    return (
        <motion.div
            className="destination-selector glass-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
        >
            <div className="selector-header">
                <h3>
                    <Target size={24} />
                    Choose Your Destination
                </h3>
                <p>Select the career role you want to achieve</p>
            </div>

            <div className="search-box">
                <Search size={18} />
                <input
                    type="text"
                    placeholder="Search roles..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            <div className="categories">
                {filteredDestinations.map((category, idx) => (
                    <div key={category.category} className="category">
                        <button
                            className={`category-header ${expandedCategory === category.category ? 'expanded' : ''}`}
                            onClick={() => setExpandedCategory(
                                expandedCategory === category.category ? null : category.category
                            )}
                        >
                            <span>{category.category}</span>
                            <ChevronRight size={18} className="chevron" />
                        </button>

                        {expandedCategory === category.category && (
                            <motion.div
                                className="roles-list"
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                transition={{ duration: 0.3 }}
                            >
                                {category.roles.map((role) => (
                                    <button
                                        key={role.id}
                                        className={`role-card ${selectedRole?.id === role.id ? 'selected' : ''}`}
                                        onClick={() => onSelect(role)}
                                    >
                                        <div className="role-info">
                                            <Briefcase size={18} />
                                            <span className="role-title">{role.title}</span>
                                        </div>
                                        <div className="role-stats">
                                            <span className={`demand demand-${role.demand.toLowerCase().replace(' ', '-')}`}>
                                                {role.demand} Demand
                                            </span>
                                            <span className="growth">
                                                <TrendingUp size={14} />
                                                {role.growth}
                                            </span>
                                        </div>
                                    </button>
                                ))}
                            </motion.div>
                        )}
                    </div>
                ))}
            </div>
        </motion.div>
    );
}

export default DestinationSelector;
