/**
 * Authentication API service for ORBIT AI
 * Handles all communication with backend auth endpoints
 */

const API_BASE_URL = `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'}/api/auth`;

/**
 * Sign up a new user
 * @param {string} email - User's email
 * @param {string} password - User's password
 * @returns {Promise<{message: string, profile_completed: boolean}>}
 */
export async function signup(email, password) {
    const response = await fetch(`${API_BASE_URL}/signup`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || 'Signup failed');
    }

    return data;
}

/**
 * Log in an existing user
 * @param {string} email - User's email
 * @param {string} password - User's password
 * @returns {Promise<{access_token: string, token_type: string, profile_completed: boolean}>}
 */
export async function login(email, password) {
    const response = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || 'Login failed');
    }

    // Store token in localStorage
    localStorage.setItem('orbitToken', data.access_token);
    localStorage.setItem('orbitProfileCompleted', data.profile_completed);

    return data;
}

/**
 * Get current user's profile
 * @returns {Promise<Object>} User profile data
 */
export async function getProfile() {
    const token = localStorage.getItem('orbitToken');

    if (!token) {
        throw new Error('Not authenticated');
    }

    const response = await fetch(`${API_BASE_URL}/me`, {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`,
        },
    });

    const data = await response.json();

    if (!response.ok) {
        if (response.status === 401) {
            localStorage.removeItem('orbitToken');
            localStorage.removeItem('orbitProfileCompleted');
            throw new Error('Session expired');
        }
        throw new Error(data.detail || 'Failed to get profile');
    }

    return data;
}

/**
 * Update user's profile
 * @param {Object} profileData - Profile fields to update
 * @returns {Promise<Object>} Updated profile data
 */
export async function updateProfile(profileData) {
    const token = localStorage.getItem('orbitToken');

    if (!token) {
        throw new Error('Not authenticated');
    }

    const response = await fetch(`${API_BASE_URL}/profile`, {
        method: 'PUT',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(profileData),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || 'Failed to update profile');
    }

    return data;
}

/**
 * Log out the current user
 */
export async function logout() {
    const token = localStorage.getItem('orbitToken');

    if (token) {
        try {
            await fetch(`${API_BASE_URL}/logout`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
            });
        } catch (error) {
            // Ignore errors during logout
        }
    }

    // Clear local storage
    localStorage.removeItem('orbitToken');
    localStorage.removeItem('orbitProfileCompleted');
    sessionStorage.removeItem('orbitProfile');
}

/**
 * Check if user is authenticated
 * @returns {boolean}
 */
export function isAuthenticated() {
    return !!localStorage.getItem('orbitToken');
}

/**
 * Get the current auth token
 * @returns {string|null}
 */
export function getToken() {
    return localStorage.getItem('orbitToken');
}

/**
 * Submit academic profile (Step 2 of onboarding)
 * @param {Object} profileData - Academic profile data
 * @returns {Promise<Object>} Updated profile with profile_completed flag
 */
export async function submitAcademicProfile(profileData) {
    const token = localStorage.getItem('orbitToken');

    if (!token) {
        throw new Error('Not authenticated');
    }

    const response = await fetch(`${API_BASE_URL}/academic-profile`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(profileData),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || 'Failed to submit academic profile');
    }

    // Update profile_completed in localStorage
    localStorage.setItem('orbitProfileCompleted', data.profile_completed);

    return data;
}

