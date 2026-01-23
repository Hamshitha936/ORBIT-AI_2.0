import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    User, GraduationCap, Sparkles, AlertCircle, ArrowRight, ArrowLeft,
    Check, X, Plus, Info
} from 'lucide-react';
import './AcademicProfilePage.css';

const skillSuggestions = [
    'Python', 'JavaScript', 'Java', 'C++', 'SQL', 'Excel', 'Communication',
    'Problem Solving', 'Leadership', 'Data Analysis', 'Writing', 'Research',
    'Public Speaking', 'Teamwork', 'Critical Thinking', 'Creativity'
];

function AcademicProfilePage() {
    const navigate = useNavigate();
    const [profile, setProfile] = useState(null);
    const [formData, setFormData] = useState({
        cgpa: '',
        skills: [],
        hasSetbacks: false,
        arrearHistory: '',
        standingArrears: ''
    });
    const [skillInput, setSkillInput] = useState('');

    useEffect(() => {
        const storedProfile = sessionStorage.getItem('orbitProfile');
        if (storedProfile) {
            setProfile(JSON.parse(storedProfile));
        }
    }, []);

    const handleAddSkill = (skill) => {
        if (skill && !formData.skills.includes(skill)) {
            setFormData(prev => ({
                ...prev,
                skills: [...prev.skills, skill]
            }));
        }
        setSkillInput('');
    };

    const handleRemoveSkill = (skill) => {
        setFormData(prev => ({
            ...prev,
            skills: prev.skills.filter(s => s !== skill)
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Combine profiles
        const fullProfile = { ...profile, ...formData };
        sessionStorage.setItem('orbitFullProfile', JSON.stringify(fullProfile));
        navigate('/dashboard');
    };

    const filteredSuggestions = skillSuggestions.filter(
        skill => skill.toLowerCase().includes(skillInput.toLowerCase()) &&
            !formData.skills.includes(skill)
    );

    return (
        <div className="academic-page">
            <div className="academic-container">
                {/* Header */}
                <div className="page-header">
                    <Link to="/signup" className="back-link">
                        <ArrowLeft size={18} />
                        Back
                    </Link>

                    <div className="step-indicator">
                        <div className="step-dot completed"><Check size={14} /></div>
                        <div className="step-line active"></div>
                        <div className="step-dot active">2</div>
                        <div className="step-line"></div>
                        <div className="step-dot">3</div>
                    </div>
                    <span className="step-label">Step 2 of 3: Academic Profile</span>
                </div>

                <motion.div
                    className="academic-form glass-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="form-intro">
                        <h2>Academic & Skill Profile</h2>
                        <p>Help us understand your strengths and challenges to create an adaptive roadmap</p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        {/* Academic Strength */}
                        <div className="form-section">
                            <h3>
                                <GraduationCap size={20} />
                                Academic Performance
                            </h3>

                            <div className="form-group">
                                <label className="form-label">
                                    Current CGPA / Grade
                                </label>
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="e.g., 8.5 or A+"
                                    value={formData.cgpa}
                                    onChange={(e) => setFormData(prev => ({ ...prev, cgpa: e.target.value }))}
                                />
                                <span className="input-hint">Enter your current academic score</span>
                            </div>
                        </div>

                        {/* Skills */}
                        <div className="form-section">
                            <h3>
                                <Sparkles size={20} />
                                Skills & Competencies
                            </h3>

                            <div className="form-group">
                                <label className="form-label">Your Skills</label>
                                <div className="skill-input-container">
                                    <input
                                        type="text"
                                        className="form-input"
                                        placeholder="Type a skill and press Enter"
                                        value={skillInput}
                                        onChange={(e) => setSkillInput(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') {
                                                e.preventDefault();
                                                handleAddSkill(skillInput);
                                            }
                                        }}
                                    />
                                </div>

                                {/* Skill Suggestions */}
                                {skillInput && filteredSuggestions.length > 0 && (
                                    <div className="skill-suggestions">
                                        {filteredSuggestions.slice(0, 5).map(skill => (
                                            <button
                                                key={skill}
                                                type="button"
                                                className="suggestion-item"
                                                onClick={() => handleAddSkill(skill)}
                                            >
                                                <Plus size={14} />
                                                {skill}
                                            </button>
                                        ))}
                                    </div>
                                )}

                                {/* Added Skills */}
                                <div className="skills-tags">
                                    {formData.skills.map(skill => (
                                        <span key={skill} className="tag">
                                            {skill}
                                            <button type="button" onClick={() => handleRemoveSkill(skill)}>
                                                <X size={14} />
                                            </button>
                                        </span>
                                    ))}
                                </div>

                                {/* Quick Add */}
                                {formData.skills.length === 0 && (
                                    <div className="quick-add">
                                        <span>Quick add:</span>
                                        {skillSuggestions.slice(0, 5).map(skill => (
                                            <button
                                                key={skill}
                                                type="button"
                                                className="quick-add-btn"
                                                onClick={() => handleAddSkill(skill)}
                                            >
                                                + {skill}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Academic Setbacks */}
                        <div className="form-section">
                            <h3>
                                <AlertCircle size={20} />
                                Academic Setbacks
                            </h3>

                            <div className="form-group">
                                <label className="form-label">Have you faced any academic setbacks?</label>
                                <div className="radio-options">
                                    <label className={`radio-option ${!formData.hasSetbacks ? 'selected' : ''}`}>
                                        <input
                                            type="radio"
                                            name="setbacks"
                                            checked={!formData.hasSetbacks}
                                            onChange={() => setFormData(prev => ({ ...prev, hasSetbacks: false }))}
                                        />
                                        <span className="radio-indicator"></span>
                                        <span>No setbacks</span>
                                    </label>
                                    <label className={`radio-option ${formData.hasSetbacks ? 'selected' : ''}`}>
                                        <input
                                            type="radio"
                                            name="setbacks"
                                            checked={formData.hasSetbacks}
                                            onChange={() => setFormData(prev => ({ ...prev, hasSetbacks: true }))}
                                        />
                                        <span className="radio-indicator"></span>
                                        <span>Yes, I have faced setbacks</span>
                                    </label>
                                </div>
                            </div>

                            {/* Conditional Fields */}
                            {formData.hasSetbacks && (
                                <motion.div
                                    className="setback-fields"
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div className="form-group">
                                        <label className="form-label">Arrear History</label>
                                        <input
                                            type="text"
                                            className="form-input"
                                            placeholder="Number of arrears faced"
                                            value={formData.arrearHistory}
                                            onChange={(e) => setFormData(prev => ({ ...prev, arrearHistory: e.target.value }))}
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Standing Arrears</label>
                                        <input
                                            type="text"
                                            className="form-input"
                                            placeholder="Current pending arrears"
                                            value={formData.standingArrears}
                                            onChange={(e) => setFormData(prev => ({ ...prev, standingArrears: e.target.value }))}
                                        />
                                    </div>
                                </motion.div>
                            )}
                        </div>

                        {/* Adaptive Note */}
                        <div className="adaptive-note">
                            <Info size={20} />
                            <div>
                                <strong>ORBIT AI will adapt your path</strong>
                                <p>Based on your profile, we'll create a roadmap that accounts for your strengths and minimizes future risks. Setbacks are stepping stones, not roadblocks.</p>
                            </div>
                        </div>

                        <div className="form-actions">
                            <Link to="/signup" className="btn btn-secondary">
                                <ArrowLeft size={18} />
                                Back
                            </Link>
                            <button type="submit" className="btn btn-primary btn-lg">
                                Generate My Career Dashboard
                                <ArrowRight size={20} />
                            </button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </div>
    );
}

export default AcademicProfilePage;
