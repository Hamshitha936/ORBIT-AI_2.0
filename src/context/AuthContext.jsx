import { createContext, useContext, useState, useEffect } from 'react';
import { login as loginService, signup as signupService, getProfile, logout as logoutService, isAuthenticated as checkAuth } from '../services/authService';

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
                // Token invalid - do not fallback to local profile, require login
                console.error('Auth check failed:', error);
                
                setIsAuthenticated(false);
                setProfileCompleted(false);
                setUser(null);
                
                // Clear any remaining local state
                localStorage.removeItem('orbitToken');
                localStorage.removeItem('orbitProfileCompleted');
            }
        } else {
            // No token - do not authenticate
            setIsAuthenticated(false);
            setProfileCompleted(false);
            setUser(null);
        }

        setIsLoading(false);
    };

    const login = async (email, password) => {
        // 1. Authenticate with backend and get token
        await loginService(email, password);
        
        // 2. Fetch profile data using the new token and update state
        try {
            const profile = await getProfile();
            setUser(profile);
            setIsAuthenticated(true);
            setProfileCompleted(profile.profile_completed || false);
            return profile;
        } catch (error) {
            console.error('Failed to load profile after login:', error);
            setUser(null);
            setIsAuthenticated(false);
            setProfileCompleted(false);
            
            // Clear any partial auth state from local storage since the login flow failed
            localStorage.removeItem('orbitToken');
            
            throw new Error("Login succeeded but couldn't load your profile — please try again");
        }
    };

    const signup = async (email, password) => {
        // Register account with backend
        await signupService(email, password);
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
        signup,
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
