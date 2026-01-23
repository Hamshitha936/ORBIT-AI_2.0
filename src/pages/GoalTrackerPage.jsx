import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Target, Plus, Check, Trash2, Calendar, Bell,
    Award, Flag, Clock, CheckCircle, Circle
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import './GoalTrackerPage.css';

const defaultGoals = [
    { id: 1, title: "Complete Python Course", category: "Learning", deadline: "2024-02-15", completed: false },
    { id: 2, title: "Build Portfolio Website", category: "Projects", deadline: "2024-03-01", completed: false }
];

function GoalTrackerPage() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [goals, setGoals] = useState([]);
    const [showAddModal, setShowAddModal] = useState(false);
    const [newGoal, setNewGoal] = useState({ title: '', category: 'Learning', deadline: '' });

    useEffect(() => {
        const saved = localStorage.getItem('careerGoals');
        setGoals(saved ? JSON.parse(saved) : defaultGoals);
    }, []);

    useEffect(() => {
        localStorage.setItem('careerGoals', JSON.stringify(goals));
    }, [goals]);

    const addGoal = () => {
        if (!newGoal.title || !newGoal.deadline) return;
        setGoals([...goals, { ...newGoal, id: Date.now(), completed: false }]);
        setNewGoal({ title: '', category: 'Learning', deadline: '' });
        setShowAddModal(false);
    };

    const toggleGoal = (id) => {
        setGoals(goals.map(g => g.id === id ? { ...g, completed: !g.completed } : g));
    };

    const deleteGoal = (id) => {
        setGoals(goals.filter(g => g.id !== id));
    };

    const completedCount = goals.filter(g => g.completed).length;
    const progress = goals.length > 0 ? (completedCount / goals.length) * 100 : 0;

    return (
        <div className="goals-page">
            <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
            <div className={`page-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>
                <div className="container">
                    <motion.div className="page-header" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
                        <div className="header-content">
                            <div className="header-icon"><Target size={28} /></div>
                            <div>
                                <h1>Goal Tracker</h1>
                                <p>Set and track your career milestones</p>
                            </div>
                        </div>
                        <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
                            <Plus size={18} /> Add Goal
                        </button>
                    </motion.div>

                    <motion.div className="progress-card glass-card" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <div className="progress-header">
                            <h3><Award size={20} /> Your Progress</h3>
                            <span>{completedCount} / {goals.length} goals completed</span>
                        </div>
                        <div className="progress-bar">
                            <div className="progress-fill" style={{ width: `${progress}%` }} />
                        </div>
                    </motion.div>

                    <div className="goals-grid">
                        {goals.map((goal, idx) => (
                            <motion.div
                                key={goal.id}
                                className={`goal-card glass-card ${goal.completed ? 'completed' : ''}`}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.05 }}
                            >
                                <div className="goal-check" onClick={() => toggleGoal(goal.id)}>
                                    {goal.completed ? <CheckCircle size={24} /> : <Circle size={24} />}
                                </div>
                                <div className="goal-content">
                                    <span className="goal-category">{goal.category}</span>
                                    <h4>{goal.title}</h4>
                                    <div className="goal-meta">
                                        <span><Calendar size={14} /> {goal.deadline}</span>
                                    </div>
                                </div>
                                <button className="delete-btn" onClick={() => deleteGoal(goal.id)}>
                                    <Trash2 size={16} />
                                </button>
                            </motion.div>
                        ))}
                    </div>

                    {goals.length === 0 && (
                        <div className="empty-state glass-card">
                            <Flag size={48} />
                            <h3>No Goals Yet</h3>
                            <p>Add your first career goal to start tracking your progress</p>
                        </div>
                    )}
                </div>
            </div>

            <AnimatePresence>
                {showAddModal && (
                    <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowAddModal(false)}>
                        <motion.div className="add-modal glass-card" initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} onClick={e => e.stopPropagation()}>
                            <h2><Plus size={20} /> Add New Goal</h2>
                            <div className="form-group">
                                <label>Goal Title</label>
                                <input type="text" placeholder="e.g., Complete AWS Certification" value={newGoal.title} onChange={e => setNewGoal({ ...newGoal, title: e.target.value })} />
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Category</label>
                                    <select value={newGoal.category} onChange={e => setNewGoal({ ...newGoal, category: e.target.value })}>
                                        <option>Learning</option>
                                        <option>Projects</option>
                                        <option>Certifications</option>
                                        <option>Networking</option>
                                        <option>Career</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Deadline</label>
                                    <input type="date" value={newGoal.deadline} onChange={e => setNewGoal({ ...newGoal, deadline: e.target.value })} />
                                </div>
                            </div>
                            <button className="btn btn-primary btn-lg" onClick={addGoal}>Add Goal</button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default GoalTrackerPage;
