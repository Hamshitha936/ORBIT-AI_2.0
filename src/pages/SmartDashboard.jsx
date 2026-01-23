import { useAuth } from '../context/AuthContext';
import GeneralDashboard from './GeneralDashboard';
import { RefreshCw } from 'lucide-react';

// Smart Dashboard - shows GeneralDashboard with sidebar
function SmartDashboard() {
    const { isLoading } = useAuth();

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

    // Always show GeneralDashboard - AI results are now on separate page
    return <GeneralDashboard />;
}

export default SmartDashboard;
