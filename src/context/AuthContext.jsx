import { createContext, useContext, useState, useEffect } from 'react';
import { getProfile, logout as logoutService, isAuthenticated as checkAuth } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [profileCompleted, setProfileCompleted] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    // Check auth status on mount
    useEffect(() => {
        checkAuthStatus();
    }, []);

    const checkAuthStatus = async () => {
        setIsLoading(true);

        // First check localStorage for persisted profile
        const localProfileCompleted = localStorage.getItem('profileCompleted') === 'true';
        const localProfile = localStorage.getItem('academicProfile');

        if (checkAuth()) {
            try {
                const profile = await getProfile();
                setUser(profile);
                setIsAuthenticated(true);
                setProfileCompleted(profile.profile_completed || localProfileCompleted);
            } catch (error) {
                // Token invalid - but still check local storage for profile
                console.error('Auth check failed:', error);

                // If we have local profile, user can still use the app
                if (localProfileCompleted && localProfile) {
                    setIsAuthenticated(true);
                    setProfileCompleted(true);
                    setUser({ profile_completed: true, ...JSON.parse(localProfile) });
                } else {
                    setIsAuthenticated(false);
                    setProfileCompleted(false);
                    setUser(null);
                }
            }
        } else {
            // No token - check if we have local profile anyway
            if (localProfileCompleted && localProfile) {
                setIsAuthenticated(true);
                setProfileCompleted(true);
                setUser({ profile_completed: true, ...JSON.parse(localProfile) });
            } else {
                setIsAuthenticated(false);
                setProfileCompleted(false);
                setUser(null);
            }
        }

        setIsLoading(false);
    };

    const login = (userData, profileComplete) => {
        setUser(userData);
        setIsAuthenticated(true);
        setProfileCompleted(profileComplete);
    };

    const logout = async () => {
        await logoutService();
        // Clear local profile data
        localStorage.removeItem('profileCompleted');
        localStorage.removeItem('academicProfile');
        setUser(null);
        setIsAuthenticated(false);
        setProfileCompleted(false);
    };

    const updateProfileStatus = (completed) => {
        setProfileCompleted(completed);
        if (user) {
            setUser({ ...user, profile_completed: completed });
        }
    };

    const refreshProfile = async () => {
        if (checkAuth()) {
            try {
                const profile = await getProfile();
                setUser(profile);
                setProfileCompleted(profile.profile_completed || false);
                return profile;
            } catch (error) {
                console.error('Failed to refresh profile:', error);
                return null;
            }
        }
        return null;
    };

    const value = {
        user,
        isAuthenticated,
        profileCompleted,
        isLoading,
        login,
        logout,
        updateProfileStatus,
        refreshProfile,
        checkAuthStatus
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}

export default AuthContext;
