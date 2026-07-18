import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { TTSProvider } from './context/TTSContext';
import { ThemeProvider } from './context/ThemeContext';
import { ProtectedRoute, ProfileRequiredRoute, PublicOnlyRoute } from './components/RouteGuards';
import LandingPage from './pages/LandingPage';
import SignUpPage from './pages/SignUpPage';
import LoginPage from './pages/LoginPage';
import AcademicProfilePage from './pages/AcademicProfilePage';
import SmartDashboard from './pages/SmartDashboard';
import MyAccountPage from './pages/MyAccountPage';
import SettingsPage from './pages/SettingsPage';
import AIChatPage from './pages/AIChatPage';
import AICareerResultPage from './pages/AICareerResultPage';
import ResumeAnalyzerPage from './pages/ResumeAnalyzerPage';
import HigherStudiesPage from './pages/HigherStudiesPage';
import CoursesPage from './pages/CoursesPage';
import JobsPage from './pages/JobsPage';
import CareerQuizPage from './pages/CareerQuizPage';
import CollegePredictorPage from './pages/CollegePredictorPage';
import GoalTrackerPage from './pages/GoalTrackerPage';
import MockInterviewPage from './pages/MockInterviewPage';
import SkillsGapPage from './pages/SkillsGapPage';
import MentorProfilesPage from './pages/MentorProfilesPage';
import MarketTrendsPage from './pages/MarketTrendsPage';
import LearningRoadmapPage from './pages/LearningRoadmapPage';
import SkillAssessmentPage from './pages/SkillAssessmentPage';
import HelpSupportPage from './pages/HelpSupportPage';
import LearningPathFormPage from './pages/LearningPathFormPage';
import LearningPathResultPage from './pages/LearningPathResultPage';
import LearningPathDashboard from './pages/LearningPathDashboard';
import Navbar from './components/Navbar';
import ChatBot from './components/ChatBot';
import './index.css';

function App() {
    return (
        <ThemeProvider>
            <Router>
                <TTSProvider>
                    <LanguageProvider>
                        <AuthProvider>
                        <div className="app">
                            <Navbar />
                            <ChatBot />
                            <AnimatePresence mode="wait">
                                <Routes>
                                    {/* Public Routes */}
                                    <Route path="/" element={<LandingPage />} />

                                    {/* Auth Routes - redirect if already logged in */}
                                    <Route path="/signup" element={
                                        <PublicOnlyRoute>
                                            <SignUpPage />
                                        </PublicOnlyRoute>
                                    } />
                                    <Route path="/login" element={
                                        <PublicOnlyRoute>
                                            <LoginPage />
                                        </PublicOnlyRoute>
                                    } />

                                    {/* Profile Completion (part of signup flow) */}
                                    <Route path="/academic-profile" element={<AcademicProfilePage />} />

                                    {/* Dashboard */}
                                    <Route path="/dashboard" element={<SmartDashboard />} />

                                    {/* AI Features */}
                                    <Route path="/ai-chat" element={<AIChatPage />} />
                                    <Route path="/ai-result" element={<AICareerResultPage />} />
                                    <Route path="/resume-analyzer" element={<ResumeAnalyzerPage />} />
                                    <Route path="/education" element={<HigherStudiesPage />} />
                                    <Route path="/courses" element={<CoursesPage />} />
                                    <Route path="/jobs" element={<JobsPage />} />
                                    <Route path="/career-quiz" element={<CareerQuizPage />} />
                                    <Route path="/college-predictor" element={<CollegePredictorPage />} />
                                    <Route path="/goal-tracker" element={<GoalTrackerPage />} />
                                    <Route path="/mock-interview" element={<MockInterviewPage />} />
                                    <Route path="/skills-gap" element={<SkillsGapPage />} />
                                    <Route path="/mentors" element={<MentorProfilesPage />} />
                                    <Route path="/market-trends" element={<MarketTrendsPage />} />
                                    <Route path="/learning-roadmap" element={<LearningRoadmapPage />} />
                                    <Route path="/skill-assessment" element={<SkillAssessmentPage />} />

                                    {/* Learning Path */}
                                    <Route path="/learning-path" element={
                                        <ProtectedRoute><LearningPathDashboard /></ProtectedRoute>
                                    } />
                                    <Route path="/learning-path/new" element={
                                        <ProtectedRoute><LearningPathFormPage /></ProtectedRoute>
                                    } />
                                    <Route path="/learning-path/:id" element={
                                        <ProtectedRoute><LearningPathResultPage /></ProtectedRoute>
                                    } />

                                    {/* Account & Settings */}
                                    <Route path="/account" element={<MyAccountPage />} />
                                    <Route path="/settings" element={<SettingsPage />} />
                                    <Route path="/help" element={<HelpSupportPage />} />

                                    {/* Legacy routes redirect to main dashboard */}
                                    <Route path="/dashboard/general" element={<Navigate to="/dashboard" replace />} />
                                    <Route path="/dashboard/full" element={<Navigate to="/dashboard" replace />} />

                                    {/* Catch all - redirect to dashboard if logged in, otherwise home */}
                                    <Route path="*" element={<Navigate to="/learning-path" replace />} />
                                </Routes>
                            </AnimatePresence>
                        </div>
                    </AuthProvider>
                </LanguageProvider>
            </TTSProvider>
        </Router>
        </ThemeProvider>
    );
}

export default App;
