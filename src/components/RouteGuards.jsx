import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * ProtectedRoute - Requires user to be authenticated
 * Redirects to login if not authenticated
 */
export function ProtectedRoute({ children }) {
    const { isAuthenticated, isLoading } = useAuth();
    const location = useLocation();

    if (isLoading) {
        return (
            <div className="loading-screen">
                <div className="loading-spinner"></div>
                <p>Loading...</p>
            </div>
        );
    }

    if (!isAuthenticated) {
        // Redirect to login, save location to redirect back after login
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return children;
}

/**
 * ProfileRequiredRoute - Requires profile to be completed
 * Redirects to /dashboard/general if profile not complete
 */
export function ProfileRequiredRoute({ children }) {
    const { isAuthenticated, profileCompleted, isLoading } = useAuth();
    const location = useLocation();

    if (isLoading) {
        return (
            <div className="loading-screen">
                <div className="loading-spinner"></div>
                <p>Loading...</p>
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    if (!profileCompleted) {
        // Redirect to general dashboard if profile not complete
        return <Navigate to="/dashboard/general" replace />;
    }

    return children;
}

/**
 * PublicOnlyRoute - Only accessible when NOT authenticated
 * Redirects authenticated users to dashboard or academic profile
 */
export function PublicOnlyRoute({ children }) {
    const { isAuthenticated, profileCompleted, isLoading } = useAuth();

    if (isLoading) {
        return (
            <div className="loading-screen">
                <div className="loading-spinner"></div>
                <p>Loading...</p>
            </div>
        );
    }

    if (isAuthenticated) {
        // Check if we need to redirect to academic profile (after signup)
        const redirectToAcademicProfile = sessionStorage.getItem('redirectToAcademicProfile');
        if (redirectToAcademicProfile === 'true') {
            sessionStorage.removeItem('redirectToAcademicProfile');
            return <Navigate to="/academic-profile" replace />;
        }

        // Redirect to learning path dashboard
        return <Navigate to="/learning-path" replace />;
    }

    return children;
}
