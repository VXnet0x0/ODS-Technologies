/**
 * ODS Technologies - Authentication API
 * Version: 1.0.0
 * 
 * This module provides authentication and authorization services
 * for ODS Technologies platforms.
 */

// Authentication endpoints configuration
const AUTH_CONFIG = {
    baseUrl: '/api/auth',
    endpoints: {
        login: '/login',
        register: '/register',
        logout: '/logout',
        refresh: '/refresh',
        verify: '/verify',
        resetPassword: '/reset-password'
    },
    tokenType: 'Bearer',
    tokenExpiry: 3600 // seconds
};

/**
 * User login authentication
 * @param {string} username - User's username
 * @param {string} password - User's password
 * @returns {Promise<Object>} Authentication result with token
 */
async function login(username, password) {
    const response = await fetch(AUTH_CONFIG.baseUrl + AUTH_CONFIG.endpoints.login, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, password })
    });

    if (!response.ok) {
        throw new Error('Authentication failed');
    }

    return await response.json();
}

/**
 * Register a new user
 * @param {Object} userData - User registration data
 * @returns {Promise<Object>} Registration result
 */
async function register(userData) {
    const response = await fetch(AUTH_CONFIG.baseUrl + AUTH_CONFIG.endpoints.register, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(userData)
    });

    if (!response.ok) {
        throw new Error('Registration failed');
    }

    return await response.json();
}

/**
 * Verify authentication token
 * @param {string} token - JWT token to verify
 * @returns {Promise<Object>} Verification result
 */
async function verifyToken(token) {
    const response = await fetch(AUTH_CONFIG.baseUrl + AUTH_CONFIG.endpoints.verify, {
        method: 'POST',
        headers: {
            'Authorization': `${AUTH_CONFIG.tokenType} ${token}`,
            'Content-Type': 'application/json'
        }
    });

    return await response.json();
}

// Export module functions
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        AUTH_CONFIG,
        login,
        register,
        verifyToken
    };
}