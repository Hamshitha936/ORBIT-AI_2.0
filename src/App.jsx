import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import LandingPage from './pages/LandingPage';
import SignUpPage from './pages/SignUpPage';
import AcademicProfilePage from './pages/AcademicProfilePage';
import DashboardPage from './pages/DashboardPage';
import LimitedAccessPage from './pages/LimitedAccessPage';
import Navbar from './components/Navbar';

function App() {
    return (
        <Router>
            <div className="app">
                <Navbar />
                <AnimatePresence mode="wait">
                    <Routes>
                        <Route path="/" element={<LandingPage />} />
                        <Route path="/signup" element={<SignUpPage />} />
                        <Route path="/academic-profile" element={<AcademicProfilePage />} />
                        <Route path="/dashboard" element={<DashboardPage />} />
                        <Route path="/limited-access" element={<LimitedAccessPage />} />
                    </Routes>
                </AnimatePresence>
            </div>
        </Router>
    );
}

export default App;
