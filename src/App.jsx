import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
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
import Navbar from './components/Navbar';
import './index.css';

function App() {
    return (
        <Router>
            <AuthProvider>
                <div className="app">
                    <Navbar />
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

                            {/* Account & Settings */}
                            <Route path="/account" element={<MyAccountPage />} />
                            <Route path="/settings" element={<SettingsPage />} />

                            {/* Legacy routes redirect to main dashboard */}
                            <Route path="/dashboard/general" element={<Navigate to="/dashboard" replace />} />
                            <Route path="/dashboard/full" element={<Navigate to="/dashboard" replace />} />

                            {/* Catch all - redirect to dashboard if logged in, otherwise home */}
                            <Route path="*" element={<Navigate to="/dashboard" replace />} />
                        </Routes>
                    </AnimatePresence>
                </div>
            </AuthProvider>
        </Router>
    );
}

export default App;
