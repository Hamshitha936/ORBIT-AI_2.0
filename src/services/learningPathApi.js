const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

/**
 * Generic API Error Handler
 * Specifically catches 500s (like AI generation failures) separately from network/auth errors.
 */
async function handleResponse(response) {
    if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
            throw new Error('AUTH_ERROR: Your session has expired. Please log in again.');
        }
        if (response.status >= 500) {
            throw new Error('SERVER_ERROR: Our AI service is currently experiencing high load or returned invalid data. Please try again.');
        }
        
        let errorMsg = 'An unexpected error occurred.';
        try {
            const errData = await response.json();
            errorMsg = errData.detail || errorMsg;
        } catch (e) {
            // Non-JSON error
        }
        throw new Error(errorMsg);
    }
    return response.json();
}

/**
 * Handle network offline issues
 */
function handleFetchError(error) {
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
        throw new Error('NETWORK_ERROR: Unable to connect to the server. Please check your internet connection.');
    }
    throw error;
}

const getHeaders = () => {
    const token = localStorage.getItem('orbitToken');
    return {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    };
};

export const learningPathApi = {
    async generatePath(data) {
        try {
            const res = await fetch(`${API_BASE}/api/learning-path/generate`, {
                method: 'POST',
                headers: getHeaders(),
                body: JSON.stringify(data)
            });
            return await handleResponse(res);
        } catch (err) {
            handleFetchError(err);
        }
    },

    async getPath(pathId) {
        try {
            const res = await fetch(`${API_BASE}/api/learning-path/${pathId}`, {
                method: 'GET',
                headers: getHeaders()
            });
            return await handleResponse(res);
        } catch (err) {
            handleFetchError(err);
        }
    },

    async getUserPaths(userId) {
        try {
            const res = await fetch(`${API_BASE}/api/learning-path/user/${userId}`, {
                method: 'GET',
                headers: getHeaders()
            });
            return await handleResponse(res);
        } catch (err) {
            handleFetchError(err);
        }
    },

    async updateMilestone(pathId, milestoneId, data) {
        try {
            const res = await fetch(`${API_BASE}/api/learning-path/${pathId}/milestone/${milestoneId}`, {
                method: 'PATCH',
                headers: getHeaders(),
                body: JSON.stringify(data)
            });
            return await handleResponse(res);
        } catch (err) {
            handleFetchError(err);
        }
    },

    async reroutePath(pathId, struggleReason) {
        try {
            const res = await fetch(`${API_BASE}/api/learning-path/${pathId}/reroute`, {
                method: 'POST',
                headers: getHeaders(),
                body: JSON.stringify({ struggle_reason: struggleReason })
            });
            return await handleResponse(res);
        } catch (err) {
            handleFetchError(err);
        }
    },

    async deletePath(pathId) {
        try {
            const res = await fetch(`${API_BASE}/api/learning-path/${pathId}`, {
                method: 'DELETE',
                headers: getHeaders()
            });
            return await handleResponse(res);
        } catch (err) {
            handleFetchError(err);
        }
    }
};
