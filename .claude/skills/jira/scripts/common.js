const https = require('https');

// Read credentials from environment
const JIRA_URL = process.env.JIRA_URL;
const JIRA_USER = process.env.JIRA_USER;
const JIRA_TOKEN = process.env.JIRA_TOKEN;

/**
 * Validate that required environment variables are set
 */
function validateCredentials() {
    if (!JIRA_URL || !JIRA_USER || !JIRA_TOKEN) {
        console.error('Error: Missing JIRA credentials in environment variables');
        console.error('Required: JIRA_URL, JIRA_USER, JIRA_TOKEN');
        console.error('');
        console.error('Set them in your environment:');
        console.error('  export JIRA_URL="https://your-domain.atlassian.net"');
        console.error('  export JIRA_USER="your-email@example.com"');
        console.error('  export JIRA_TOKEN="your-api-token"');
        process.exit(1);
    }
}

/**
 * Get base64 encoded auth header
 */
function getAuthHeader() {
    return Buffer.from(`${JIRA_USER}:${JIRA_TOKEN}`).toString('base64');
}

/**
 * Make an HTTP request to Jira API
 * @param {string} method - HTTP method (GET, POST, PUT, DELETE)
 * @param {string} path - API path (e.g., /rest/api/3/issue/KEY-123)
 * @param {object|null} body - Request body for POST/PUT
 * @returns {Promise<object>} - Parsed JSON response
 */
function jiraRequest(method, path, body = null) {
    return new Promise((resolve, reject) => {
        const url = new URL(`${JIRA_URL}${path}`);

        const options = {
            hostname: url.hostname,
            path: url.pathname + url.search,
            method: method,
            headers: {
                'Authorization': `Basic ${getAuthHeader()}`,
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            }
        };

        const req = https.request(options, (res) => {
            let data = '';

            res.on('data', chunk => data += chunk);

            res.on('end', () => {
                // Handle no-content responses
                if (res.statusCode === 204 || data === '') {
                    resolve({ success: true, statusCode: res.statusCode });
                    return;
                }

                // Handle error responses
                if (res.statusCode >= 400) {
                    let errorMsg;
                    try {
                        const errorData = JSON.parse(data);
                        errorMsg = errorData.errorMessages?.join(', ') ||
                                   errorData.errors ? JSON.stringify(errorData.errors) :
                                   data;
                    } catch {
                        errorMsg = data;
                    }
                    reject(new Error(`Jira API error (${res.statusCode}): ${errorMsg}`));
                    return;
                }

                // Parse successful response
                try {
                    resolve(JSON.parse(data));
                } catch (e) {
                    reject(new Error(`Failed to parse response: ${e.message}`));
                }
            });
        });

        req.on('error', (e) => {
            reject(new Error(`Request failed: ${e.message}`));
        });

        if (body) {
            req.write(JSON.stringify(body));
        }

        req.end();
    });
}

/**
 * Format issue for display
 */
function formatIssue(issue) {
    const key = issue.key;
    const summary = issue.fields?.summary || 'No summary';
    const status = issue.fields?.status?.name || 'Unknown';
    const assignee = issue.fields?.assignee?.displayName || 'Unassigned';
    const priority = issue.fields?.priority?.name || 'None';
    const issueType = issue.fields?.issuetype?.name || 'Unknown';
    const reporter = issue.fields?.reporter?.displayName || 'Unknown';
    const created = issue.fields?.created ? new Date(issue.fields.created).toLocaleDateString() : 'Unknown';
    const updated = issue.fields?.updated ? new Date(issue.fields.updated).toLocaleDateString() : 'Unknown';

    return {
        key,
        summary,
        status,
        assignee,
        priority,
        issueType,
        reporter,
        created,
        updated,
        description: issue.fields?.description
    };
}

/**
 * Print formatted issue to console
 */
function printIssue(issue) {
    const formatted = formatIssue(issue);
    console.log(`${formatted.key}: ${formatted.summary}`);
    console.log(`  Type: ${formatted.issueType} | Status: ${formatted.status} | Priority: ${formatted.priority}`);
    console.log(`  Assignee: ${formatted.assignee} | Reporter: ${formatted.reporter}`);
    console.log(`  Created: ${formatted.created} | Updated: ${formatted.updated}`);
}

/**
 * Handle script errors uniformly
 */
function handleError(error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
}

module.exports = {
    validateCredentials,
    jiraRequest,
    formatIssue,
    printIssue,
    handleError,
    JIRA_URL,
    JIRA_USER
};
