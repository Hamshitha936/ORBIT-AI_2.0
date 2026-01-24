import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    GraduationCap, Building, BookOpen, Calendar, Award,
    AlertCircle, Sparkles, ArrowRight, ArrowLeft, Check, X, Plus, Info
} from 'lucide-react';
import { submitAcademicProfile } from '../services/authService';
import { useAuth } from '../context/AuthContext';
import TranslatedText from '../components/TranslatedText';
import './AcademicProfilePage.css';

const educationLevels = [
    { id: 'school', label: 'School', description: 'Class 9-12' },
    { id: 'diploma', label: 'Diploma', description: 'Polytechnic' },
    { id: 'ug', label: 'Undergraduate', description: 'B.E/B.Tech/B.Sc/BA' },
    { id: 'pg', label: 'Postgraduate', description: 'M.Tech/MBA/M.Sc' }
];

const gradingScales = [
    { id: '10', label: 'Out of 10' },
    { id: '4', label: 'Out of 4 (GPA)' },
    { id: 'percentage', label: 'Percentage' }
];

const interestOptions = [
    'Software Development', 'Data Science', 'AI/ML', 'Web Development',
    'Mobile Development', 'Cloud Computing', 'Cybersecurity', 'DevOps',
    'Blockchain', 'IoT', 'Game Development', 'UI/UX Design',
    'Product Management', 'Research', 'Entrepreneurship', 'Consulting'
];

const skillSuggestions = [
    'Python', 'JavaScript', 'Java', 'C++', 'SQL', 'React', 'Node.js',
    'Machine Learning', 'Data Analysis', 'Git', 'Docker', 'AWS',
    'Problem Solving', 'Communication', 'Leadership', 'Teamwork'
];

function AcademicProfilePage() {
    const navigate = useNavigate();
    const { refreshProfile, updateProfileStatus } = useAuth();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [skillInput, setSkillInput] = useState('');

    const [formData, setFormData] = useState({
        full_name: '',
        education_level: '',
        institution_name: '',
        degree_or_program: '',
        department: '',
        current_semester_or_grade: '',
        passing_in_year: '',
        passing_out_year: '',
        cgpa: '',
        grading_scale: '10',
        has_arrears: false,
        cleared_arrears_count: '',
        standing_arrears_count: '',
        standing_arrears_subjects: '',
        skills: [],
        area_of_interest: []
    });

    // Load data from previous step if available
    useEffect(() => {
        const storedProfile = sessionStorage.getItem('orbitProfile');
        if (storedProfile) {
            const profile = JSON.parse(storedProfile);
            setFormData(prev => ({
                ...prev,
                full_name: profile.fullName || '',
                education_level: profile.educationLevel || '',
                area_of_interest: profile.interests || []
            }));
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

    const handleInterestToggle = (interest) => {
        setFormData(prev => ({
            ...prev,
            area_of_interest: prev.area_of_interest.includes(interest)
                ? prev.area_of_interest.filter(i => i !== interest)
                : [...prev.area_of_interest, interest]
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            // Prepare data
            const submitData = {
                ...formData,
                passing_in_year: formData.passing_in_year ? parseInt(formData.passing_in_year) : null,
                passing_out_year: formData.passing_out_year ? parseInt(formData.passing_out_year) : null,
                cleared_arrears_count: formData.cleared_arrears_count ? parseInt(formData.cleared_arrears_count) : null,
                standing_arrears_count: formData.standing_arrears_count ? parseInt(formData.standing_arrears_count) : null
            };

            // Save profile locally (bypass backend for now)
            localStorage.setItem('academicProfile', JSON.stringify(submitData));
            localStorage.setItem('profileCompleted', 'true');

            // Update auth context
            updateProfileStatus(true);

            // Clear session storage
            sessionStorage.removeItem('orbitProfile');

            // Redirect to dashboard with full access
            navigate('/dashboard');
        } catch (err) {
            setError(err.message || 'Failed to save profile');
        } finally {
            setIsLoading(false);
        }
    };

    const isFormValid = formData.education_level &&
        formData.institution_name &&
        formData.cgpa &&
        formData.area_of_interest.length > 0;

    const filteredSuggestions = skillSuggestions.filter(
        skill => skill.toLowerCase().includes(skillInput.toLowerCase()) &&
            !formData.skills.includes(skill)
    );

    return (
        <div className="academic-page">
            <div className="academic-container">
                {/* Left Panel - Visual */}
                <motion.div
                    className="academic-visual"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="visual-content">
                        <div className="avatar-container">
                            <div className="avatar-ring ring-1"></div>
                            <div className="avatar-ring ring-2"></div>
                            <div className="avatar-placeholder">
                                <GraduationCap size={48} />
                            </div>
                        </div>

                        <h2><TranslatedText>Academic Profile</TranslatedText></h2>
                        <p><TranslatedText>Tell us about your education to unlock personalized career navigation.</TranslatedText></p>

                        <div className="visual-features">
                            <div className="visual-feature">
                                <Check size={16} />
                                <span><TranslatedText>Personalized Roadmaps</TranslatedText></span>
                            </div>
                            <div className="visual-feature">
                                <Check size={16} />
                                <span><TranslatedText>Skill Gap Analysis</TranslatedText></span>
                            </div>
                            <div className="visual-feature">
                                <Check size={16} />
                                <span><TranslatedText>Career Recommendations</TranslatedText></span>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Right Panel - Form */}
                <motion.div
                    className="academic-form-container"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    <div className="form-header">
                        <div className="step-indicator">
                            <div className="step-dot completed"><Check size={14} /></div>
                            <div className="step-line active"></div>
                            <div className="step-dot active">2</div>
                        </div>
                        <span className="step-label"><TranslatedText>Step 2 of 2: Academic Details</TranslatedText></span>
                    </div>

                    <h3><TranslatedText>Complete Your Academic Profile</TranslatedText> 🎓</h3>
                    <p className="form-subtitle"><TranslatedText>This helps us create an adaptive career roadmap just for you</TranslatedText></p>

                    {error && (
                        <motion.div
                            className="error-message"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            {error}
                        </motion.div>
                    )}

                    <form onSubmit={handleSubmit}>
                        {/* Education Level */}
                        <div className="form-section">
                            <h4><GraduationCap size={18} /> <TranslatedText>Education Level</TranslatedText></h4>
                            <div className="education-grid">
                                {educationLevels.map((level) => (
                                    <button
                                        key={level.id}
                                        type="button"
                                        className={`education-option ${formData.education_level === level.id ? 'selected' : ''}`}
                                        onClick={() => setFormData(prev => ({ ...prev, education_level: level.id }))}
                                        disabled={isLoading}
                                    >
                                        <span className="option-label">{level.label}</span>
                                        <span className="option-desc">{level.description}</span>
                                        {formData.education_level === level.id && (
                                            <div className="option-check"><Check size={14} /></div>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Institution Details */}
                        <div className="form-section">
                            <h4><Building size={18} /> <TranslatedText>Institution Details</TranslatedText></h4>

                            <div className="form-group">
                                <label className="form-label"><TranslatedText>Institution Name</TranslatedText> *</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="e.g., ABC Engineering College"
                                    value={formData.institution_name}
                                    onChange={(e) => setFormData(prev => ({ ...prev, institution_name: e.target.value }))}
                                    required
                                    disabled={isLoading}
                                />
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label"><TranslatedText>Degree/Program</TranslatedText></label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        placeholder="e.g., B.Tech, B.Sc"
                                        value={formData.degree_or_program}
                                        onChange={(e) => setFormData(prev => ({ ...prev, degree_or_program: e.target.value }))}
                                        disabled={isLoading}
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label"><TranslatedText>Department</TranslatedText></label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        placeholder="e.g., Computer Science"
                                        value={formData.department}
                                        onChange={(e) => setFormData(prev => ({ ...prev, department: e.target.value }))}
                                        disabled={isLoading}
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label"><TranslatedText>Current Semester/Grade</TranslatedText></label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        placeholder="e.g., 6th Semester"
                                        value={formData.current_semester_or_grade}
                                        onChange={(e) => setFormData(prev => ({ ...prev, current_semester_or_grade: e.target.value }))}
                                        disabled={isLoading}
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label"><TranslatedText>Passing Out Year</TranslatedText></label>
                                    <input
                                        type="number"
                                        className="form-input"
                                        placeholder="e.g., 2025"
                                        value={formData.passing_out_year}
                                        onChange={(e) => setFormData(prev => ({ ...prev, passing_out_year: e.target.value }))}
                                        min="2000"
                                        max="2040"
                                        disabled={isLoading}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Academic Performance */}
                        <div className="form-section">
                            <h4><Award size={18} /> <TranslatedText>Academic Performance</TranslatedText></h4>

                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label"><TranslatedText>CGPA/Grade</TranslatedText> *</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        placeholder="e.g., 8.5 or A+"
                                        value={formData.cgpa}
                                        onChange={(e) => setFormData(prev => ({ ...prev, cgpa: e.target.value }))}
                                        required
                                        disabled={isLoading}
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label"><TranslatedText>Grading Scale</TranslatedText></label>
                                    <select
                                        className="form-input"
                                        value={formData.grading_scale}
                                        onChange={(e) => setFormData(prev => ({ ...prev, grading_scale: e.target.value }))}
                                        disabled={isLoading}
                                    >
                                        {gradingScales.map(scale => (
                                            <option key={scale.id} value={scale.id}>{scale.label}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Arrear Status */}
                        <div className="form-section">
                            <h4><AlertCircle size={18} /> <TranslatedText>Academic Setbacks</TranslatedText></h4>

                            <div className="form-group">
                                <label className="form-label"><TranslatedText>Do you have any arrears/backlogs?</TranslatedText></label>
                                <div className="radio-options">
                                    <label className={`radio-option ${!formData.has_arrears ? 'selected' : ''}`}>
                                        <input
                                            type="radio"
                                            name="arrears"
                                            checked={!formData.has_arrears}
                                            onChange={() => setFormData(prev => ({ ...prev, has_arrears: false }))}
                                            disabled={isLoading}
                                        />
                                        <span className="radio-indicator"></span>
                                        <span><TranslatedText>No arrears</TranslatedText></span>
                                    </label>
                                    <label className={`radio-option ${formData.has_arrears ? 'selected' : ''}`}>
                                        <input
                                            type="radio"
                                            name="arrears"
                                            checked={formData.has_arrears}
                                            onChange={() => setFormData(prev => ({ ...prev, has_arrears: true }))}
                                            disabled={isLoading}
                                        />
                                        <span className="radio-indicator"></span>
                                        <span><TranslatedText>Yes, I have arrears</TranslatedText></span>
                                    </label>
                                </div>
                            </div>

                            {formData.has_arrears && (
                                <motion.div
                                    className="arrear-fields"
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label className="form-label"><TranslatedText>Cleared Arrears</TranslatedText></label>
                                            <input
                                                type="number"
                                                className="form-input"
                                                placeholder="0"
                                                value={formData.cleared_arrears_count}
                                                onChange={(e) => setFormData(prev => ({ ...prev, cleared_arrears_count: e.target.value }))}
                                                min="0"
                                                disabled={isLoading}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label"><TranslatedText>Standing Arrears</TranslatedText></label>
                                            <input
                                                type="number"
                                                className="form-input"
                                                placeholder="0"
                                                value={formData.standing_arrears_count}
                                                onChange={(e) => setFormData(prev => ({ ...prev, standing_arrears_count: e.target.value }))}
                                                min="0"
                                                disabled={isLoading}
                                            />
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label"><TranslatedText>Standing Arrear Subjects</TranslatedText></label>
                                        <input
                                            type="text"
                                            className="form-input"
                                            placeholder="e.g., Maths, Physics"
                                            value={formData.standing_arrears_subjects}
                                            onChange={(e) => setFormData(prev => ({ ...prev, standing_arrears_subjects: e.target.value }))}
                                            disabled={isLoading}
                                        />
                                    </div>
                                </motion.div>
                            )}
                        </div>

                        {/* Skills */}
                        <div className="form-section">
                            <h4><Sparkles size={18} /> <TranslatedText>Skills</TranslatedText></h4>

                            <div className="form-group">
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
                                        disabled={isLoading}
                                    />
                                </div>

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
                            </div>
                        </div>

                        {/* Areas of Interest */}
                        <div className="form-section">
                            <h4><BookOpen size={18} /> <TranslatedText>Areas of Interest</TranslatedText> *</h4>

                            <div className="interests-grid">
                                {interestOptions.map((interest) => (
                                    <button
                                        key={interest}
                                        type="button"
                                        className={`interest-tag ${formData.area_of_interest.includes(interest) ? 'selected' : ''}`}
                                        onClick={() => handleInterestToggle(interest)}
                                        disabled={isLoading}
                                    >
                                        {formData.area_of_interest.includes(interest) && <Check size={14} />}
                                        {interest}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Adaptive Note */}
                        <div className="adaptive-note">
                            <Info size={20} />
                            <div>
                                <strong><TranslatedText>ORBIT AI will adapt your path</TranslatedText></strong>
                                <p><TranslatedText>Based on your profile, we'll create a roadmap that accounts for your strengths. Setbacks become detours, not dead ends.</TranslatedText></p>
                            </div>
                        </div>

                        <div className="form-actions">
                            <Link to="/dashboard" className="btn btn-secondary">
                                <ArrowLeft size={18} />
                                <TranslatedText>Skip for now</TranslatedText>
                            </Link>
                            <button
                                type="submit"
                                className="btn btn-primary btn-lg"
                                disabled={!isFormValid || isLoading}
                            >
                                {isLoading ? (
                                    <>
                                        <span className="loading-spinner"></span>
                                        <TranslatedText>Saving...</TranslatedText>
                                    </>
                                ) : (
                                    <>
                                        <TranslatedText>Complete Profile</TranslatedText>
                                        <ArrowRight size={20} />
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </div>
    );
}

export default AcademicProfilePage;
