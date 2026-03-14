/**
 * ODS Technologies - ASC API (Application Source Code)
 * Version: 1.0.0
 * 
 * This module provides source code management and retrieval services
 * for ODS software and components.
 */

const ASC_CONFIG = {
    baseUrl: '/api/asc',
    endpoints: {
        getSource: '/source',
        listRepos: '/repos',
        getFile: '/file',
        search: '/search',
        download: '/download',
        upload: '/upload'
    },
    defaultBranch: 'main',
    maxFileSize: 10 * 1024 * 1024 // 10MB
};

/**
 * Get source code repository information
 * @param {string} repoId - Repository identifier
 * @returns {Promise<Object>} Repository data
 */
async function getSource(repoId) {
    const response = await fetch(`${ASC_CONFIG.baseUrl}${ASC_CONFIG.endpoints.getSource}/${repoId}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        }
    });

    if (!response.ok) {
        throw new Error('Failed to fetch source repository');
    }

    return await response.json();
}

/**
 * List all available repositories
 * @param {Object} options - List options (pagination, filters)
 * @returns {Promise<Array>} List of repositories
 */
async function listRepos(options = {}) {
    const params = new URLSearchParams(options);
    const response = await fetch(`${ASC_CONFIG.baseUrl}${ASC_CONFIG.endpoints.listRepos}?${params}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        }
    });

    return await response.json();
}

/**
 * Get specific file from repository
 * @param {string} repoId - Repository identifier
 * @param {string} filePath - Path to file in repository
 * @returns {Promise<Object>} File content and metadata
 */
async function getFile(repoId, filePath) {
    const response = await fetch(
        `${ASC_CONFIG.baseUrl}${ASC_CONFIG.endpoints.getFile}/${repoId}?path=${encodeURIComponent(filePath)}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        }
    );

    if (!response.ok) {
        throw new Error('Failed to fetch file');
    }

    return await response.json();
}

/**
 * Download repository as archive
 * @param {string} repoId - Repository identifier
 * @param {string} format - Archive format (zip, tar.gz)
 * @returns {Promise<Blob>} Archive file
 */
async function downloadRepo(repoId, format = 'zip') {
    const response = await fetch(
        `${ASC_CONFIG.baseUrl}${ASC_CONFIG.endpoints.download}/${repoId}?format=${format}`, {
            method: 'GET'
        }
    );

    if (!response.ok) {
        throw new Error('Failed to download repository');
    }

    return await response.blob();
}

// Export module functions
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        ASC_CONFIG,
        getSource,
        listRepos,
        getFile,
        downloadRepo
    };
}