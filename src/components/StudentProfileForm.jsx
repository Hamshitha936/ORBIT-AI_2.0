import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, GraduationCap, Sparkles, Clock, X, Plus, Check } from 'lucide-react';
import './StudentProfileForm.css';

const SKILL_SUGGESTIONS = [
    'Python', 'JavaScript', 'Java', 'C++', 'React', 'Node.js', 'SQL', 'MongoDB',
    'Machine Learning', 'Data Science', 'AWS', 'Docker', 'Kubernetes', 'Git',
    'HTML/CSS', 'TypeScript', 'Go', 'Rust', 'Flutter', 'Swift', 'TensorFlow',
    'PyTorch', 'REST APIs', 'GraphQL', 'Linux', 'Agile', 'System Design'
];

const INTEREST_OPTIONS = [
    'Web Development', 'Mobile Development', 'Data Science', 'Machine Learning',
    'Cloud Computing', 'DevOps', 'Cybersecurity', 'Game Development',
    'Blockchain', 'IoT', 'AR/VR', 'Embedded Systems'
];

function StudentProfileForm({ onSubmit, initialData }) {
    // Handle null/undefined initialData
    const safeInitialData = initialData || {};

    const [formData, setFormData] = useState({
        name: safeInitialData.name || '',
        skills: safeInitialData.skills || [],
        cgpa: safeInitialData.cgpa || '',
        interests: safeInitialData.interests || [],
        yearsToGraduation: safeInitialData.yearsToGraduation || '2',
    });

    const [skillInput, setSkillInput] = useState('');
    const [showSuggestions, setShowSuggestions] = useState(false);

    const handleAddSkill = (skill) => {
        if (skill && !formData.skills.includes(skill)) {
            setFormData(prev => ({
                ...prev,
                skills: [...prev.skills, skill]
            }));
        }
        setSkillInput('');
        setShowSuggestions(false);
    };

    const handleRemoveSkill = (skill) => {
        setFormData(prev => ({
            ...prev,
            skills: prev.skills.filter(s => s !== skill)
        }));
    };

    const handleToggleInterest = (interest) => {
        setFormData(prev => ({
            ...prev,
            interests: prev.interests.includes(interest)
                ? prev.interests.filter(i => i !== interest)
                : [...prev.interests, interest]
        }));
    };

    const filteredSuggestions = SKILL_SUGGESTIONS.filter(
        skill => skill.toLowerCase().includes(skillInput.toLowerCase()) &&
            !formData.skills.includes(skill)
    );

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <motion.form
            className="profile-form glass-card"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="form-header">
                <h3>Your Profile</h3>
                <p>Tell us about your current skills and academic status</p>
            </div>

            {/* Name */}
            <div className="form-group">
                <label className="form-label">
                    <User size={16} />
                    Your Name
                </label>
                <input
                    type="text"
                    className="form-input"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    required
                />
            </div>

            {/* Skills */}
            <div className="form-group">
                <label className="form-label">
                    <Sparkles size={16} />
                    Current Skills
                </label>
                <div className="skills-input-container">
                    <input
                        type="text"
                        className="form-input"
                        placeholder="Type a skill and press Enter"
                        value={skillInput}
                        onChange={(e) => {
                            setSkillInput(e.target.value);
                            setShowSuggestions(true);
                        }}
                        onFocus={() => setShowSuggestions(true)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                e.preventDefault();
                                handleAddSkill(skillInput);
                            }
                        }}
                    />
                    {showSuggestions && skillInput && filteredSuggestions.length > 0 && (
                        <div className="skill-suggestions">
                            {filteredSuggestions.slice(0, 6).map(skill => (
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
                </div>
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
                {formData.skills.length === 0 && (
                    <div className="quick-add">
                        <span>Quick add:</span>
                        {SKILL_SUGGESTIONS.slice(0, 5).map(skill => (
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

            {/* CGPA */}
            <div className="form-group">
                <label className="form-label">
                    <GraduationCap size={16} />
                    Current CGPA (out of 10)
                </label>
                <input
                    type="number"
                    className="form-input"
                    placeholder="e.g., 8.5"
                    min="0"
                    max="10"
                    step="0.1"
                    value={formData.cgpa}
                    onChange={(e) => setFormData(prev => ({ ...prev, cgpa: e.target.value }))}
                    required
                />
            </div>

            {/* Years to Graduation */}
            <div className="form-group">
                <label className="form-label">
                    <Clock size={16} />
                    Years to Graduation
                </label>
                <select
                    className="form-input"
                    value={formData.yearsToGraduation}
                    onChange={(e) => setFormData(prev => ({ ...prev, yearsToGraduation: e.target.value }))}
                >
                    <option value="0.5">Less than 1 year</option>
                    <option value="1">1 year</option>
                    <option value="2">2 years</option>
                    <option value="3">3 years</option>
                    <option value="4">4 years</option>
                </select>
            </div>

            {/* Interests */}
            <div className="form-group">
                <label className="form-label">
                    <Sparkles size={16} />
                    Areas of Interest
                </label>
                <div className="interests-grid">
                    {INTEREST_OPTIONS.map(interest => (
                        <button
                            key={interest}
                            type="button"
                            className={`interest-option ${formData.interests.includes(interest) ? 'selected' : ''}`}
                            onClick={() => handleToggleInterest(interest)}
                        >
                            {formData.interests.includes(interest) && <Check size={14} />}
                            {interest}
                        </button>
                    ))}
                </div>
            </div>

            <button type="submit" className="btn btn-primary submit-btn">
                Continue to Destination
            </button>
        </motion.form>
    );
}

export default StudentProfileForm;
