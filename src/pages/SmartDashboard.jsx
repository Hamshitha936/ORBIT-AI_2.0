import { useAuth } from '../context/AuthContext';
import DashboardPage from './DashboardPage';
import GeneralDashboard from './GeneralDashboard';
import { RefreshCw } from 'lucide-react';

// Smart Dashboard - shows full AI dashboard when profile is completed
function SmartDashboard() {
    const { profileCompleted, isLoading } = useAuth();

    if (isLoading) {
        return (
            <div style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(180deg, #0a0f1a 0%, #151d2e 100%)'
            }}>
                <div style={{ textAlign: 'center' }}>
                    <RefreshCw className="spinning" size={32} style={{ color: '#f97316' }} />
                    <p style={{ marginTop: '1rem', color: '#94a3b8' }}>Loading...</p>
                </div>
            </div>
        );
    }

    // If profile is completed, show full AI dashboard with career roadmap
    if (profileCompleted) {
        return <DashboardPage />;
    }

    // Otherwise show limited dashboard
    return <GeneralDashboard showSidebar={true} />;
}

export default SmartDashboard;
