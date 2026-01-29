const { validateCredentials, jiraRequest, handleError } = require('./common');

// Validate credentials
validateCredentials();

// Get arguments
const issueKey = process.argv[2];
const timeSpent = process.argv[3];
const comment = process.argv[4] || '';

if (!issueKey || !timeSpent) {
    console.error('Usage: node add-worklog.js <ISSUE-KEY> "<TIME-SPENT>" ["<COMMENT>"]');
    console.error('');
    console.error('Time format: Use Jira notation (1h, 30m, 1d, 1w)');
    console.error('');
    console.error('Examples:');
    console.error('  node add-worklog.js PROJ-123 "2h"');
    console.error('  node add-worklog.js PROJ-123 "1h 30m" "Code review and testing"');
    console.error('  node add-worklog.js PROJ-123 "1d" "Full day implementation"');
    process.exit(1);
}

async function addWorklog() {
    const body = {
        timeSpent: timeSpent
    };

    // Add comment if provided (in ADF format)
    if (comment) {
        body.comment = {
            type: 'doc',
            version: 1,
            content: [
                {
                    type: 'paragraph',
                    content: [
                        {
                            type: 'text',
                            text: comment
                        }
                    ]
                }
            ]
        };
    }

    const result = await jiraRequest('POST', `/rest/api/3/issue/${issueKey}/worklog`, body);

    console.log(`Worklog added to ${issueKey} successfully!`);
    console.log(`  Worklog ID: ${result.id}`);
    console.log(`  Time spent: ${result.timeSpent}`);
    console.log(`  Author: ${result.author?.displayName || 'Unknown'}`);
    console.log(`  Started: ${new Date(result.started).toLocaleString()}`);
    if (comment) {
        console.log(`  Comment: ${comment}`);
    }
}

addWorklog().catch(handleError);
