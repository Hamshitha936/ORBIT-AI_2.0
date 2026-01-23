import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute, ProfileRequiredRoute, PublicOnlyRoute } from './components/RouteGuards';
import LandingPage from './pages/LandingPage';
import SignUpPage from './pages/SignUpPage';
import LoginPage from './pages/LoginPage';
import AcademicProfilePage from './pages/AcademicProfilePage';
import GeneralDashboard from './pages/GeneralDashboard';
import FullDashboard from './pages/FullDashboard';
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

                            {/* Single Dashboard - handles auth internally */}
                            <Route path="/dashboard" element={<GeneralDashboard />} />

                            {/* Legacy routes redirect to main dashboard */}
                            <Route path="/dashboard/general" element={<Navigate to="/dashboard" replace />} />
                            <Route path="/dashboard/full" element={<Navigate to="/dashboard" replace />} />

                            {/* Catch all - redirect to home */}
                            <Route path="*" element={<Navigate to="/" replace />} />
                        </Routes>
                    </AnimatePresence>
                </div>
            </AuthProvider>
        </Router>
    );
}

export default App;


