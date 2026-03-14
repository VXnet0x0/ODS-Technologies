/**
 * ODS Technologies - Update API
 * Version: 1.0.0
 * 
 * This module provides software update checking and delivery
 * services for ODS products.
 */

const UPDATE_CONFIG = {
    baseUrl: '/api/update',
    endpoints: {
        check: '/check',
        download: '/download',
        changelog: '/changelog',
        latest: '/latest',
        versions: '/versions'
    },
    currentVersion: '1.0.0',
    autoUpdate: true
};

/**
 * Check for available updates
 * @param {string} productId - Product identifier
 * @param {string} currentVersion - Current installed version
 * @returns {Promise<Object>} Update information
 */
async function checkForUpdates(productId, currentVersion) {
    const response = await fetch(
        `${UPDATE_CONFIG.baseUrl}${UPDATE_CONFIG.endpoints.check}?product=${productId}&version=${currentVersion}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        }
    );

    if (!response.ok) {
        throw new Error('Failed to check for updates');
    }

    return await response.json();
}

/**
 * Get the latest version information
 * @param {string} productId - Product identifier
 * @returns {Promise<Object>} Latest version details
 */
async function getLatestVersion(productId) {
    const response = await fetch(
        `${UPDATE_CONFIG.baseUrl}${UPDATE_CONFIG.endpoints.latest}?product=${productId}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        }
    );

    return await response.json();
}

/**
 * Get changelog for a specific version
 * @param {string} productId - Product identifier
 * @param {string} version - Version number
 * @returns {Promise<Object>} Changelog data
 */
async function getChangelog(productId, version) {
    const response = await fetch(
        `${UPDATE_CONFIG.baseUrl}${UPDATE_CONFIG.endpoints.changelog}?product=${productId}&version=${version}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        }
    );

    return await response.json();
}

/**
 * Get all available versions for a product
 * @param {string} productId - Product identifier
 * @returns {Promise<Array>} List of available versions
 */
async function getVersions(productId) {
    const response = await fetch(
        `${UPDATE_CONFIG.baseUrl}${UPDATE_CONFIG.endpoints.versions}?product=${productId}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        }
    );

    return await response.json();
}

/**
 * Download update package
 * @param {string} productId - Product identifier
 * @param {string} version - Version to download
 * @returns {Promise<Blob>} Update package file
 */
async function downloadUpdate(productId, version) {
    const response = await fetch(
        `${UPDATE_CONFIG.baseUrl}${UPDATE_CONFIG.endpoints.download}?product=${productId}&version=${version}`, {
            method: 'GET'
        }
    );

    if (!response.ok) {
        throw new Error('Failed to download update');
    }

    return await response.blob();
}

// Export module functions
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        UPDATE_CONFIG,
        checkForUpdates,
        getLatestVersion,
        getChangelog,
        getVersions,
        downloadUpdate
    };
}