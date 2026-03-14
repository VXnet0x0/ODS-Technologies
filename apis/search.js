/**
 * ODS Technologies - Search API
 * Version: 1.0.0
 * 
 * This module provides search functionality for ODS software,
 * documentation, and resources.
 */

const SEARCH_CONFIG = {
    baseUrl: '/api/search',
    endpoints: {
        search: '/search',
        suggest: '/suggest',
        trending: '/trending',
        recent: '/recent'
    },
    maxResults: 50,
    searchTypes: ['software', 'documentation', 'source', 'forum']
};

/**
 * Perform a search query
 * @param {string} query - Search query string
 * @param {Object} options - Search options (type, limit, offset)
 * @returns {Promise<Array>} Search results
 */
async function search(query, options = {}) {
    const searchParams = new URLSearchParams({
        q: query,
        type: options.type || 'all',
        limit: options.limit || SEARCH_CONFIG.maxResults,
        offset: options.offset || 0
    });

    const response = await fetch(`${SEARCH_CONFIG.baseUrl}${SEARCH_CONFIG.endpoints.search}?${searchParams}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        }
    });

    if (!response.ok) {
        throw new Error('Search failed');
    }

    return await response.json();
}

/**
 * Get search suggestions based on partial query
 * @param {string} partial - Partial query string
 * @returns {Promise<Array>} Suggested terms
 */
async function getSuggestions(partial) {
    const response = await fetch(
        `${SEARCH_CONFIG.baseUrl}${SEARCH_CONFIG.endpoints.suggest}?q=${encodeURIComponent(partial)}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        }
    );

    return await response.json();
}

/**
 * Get trending searches
 * @returns {Promise<Array>} Trending search terms
 */
async function getTrending() {
    const response = await fetch(SEARCH_CONFIG.baseUrl + SEARCH_CONFIG.endpoints.trending, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        }
    });

    return await response.json();
}

/**
 * Get recent searches for current user
 * @returns {Promise<Array>} Recent search terms
 */
async function getRecent() {
    const response = await fetch(SEARCH_CONFIG.baseUrl + SEARCH_CONFIG.endpoints.recent, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        }
    });

    return await response.json();
}

// Export module functions
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        SEARCH_CONFIG,
        search,
        getSuggestions,
        getTrending,
        getRecent
    };
}