const { validateCredentials, jiraRequest, handleError } = require('./common');

// Validate credentials
validateCredentials();

// Get project key from command line argument
const projectKey = process.argv[2];

if (!projectKey) {
    console.error('Usage: node get-issue-types.js <PROJECT-KEY>');
    console.error('Example: node get-issue-types.js PROJ');
    process.exit(1);
}

async function getIssueTypes() {
    const result = await jiraRequest('GET', `/rest/api/3/issue/createmeta/${projectKey}/issuetypes`);

    if (!result.issueTypes || result.issueTypes.length === 0) {
        console.log(`No issue types found for project ${projectKey}`);
        return;
    }

    console.log(`Issue types for project ${projectKey}:\n`);

    result.issueTypes.forEach(issueType => {
        console.log(`${issueType.name}`);
        console.log(`  ID: ${issueType.id}`);
        if (issueType.description) {
            console.log(`  Description: ${issueType.description}`);
        }
        console.log(`  Subtask: ${issueType.subtask ? 'Yes' : 'No'}`);
        console.log('');
    });

    console.log('Tip: Use the ID with get-create-meta.js to see required fields for creating an issue of that type.');
}

getIssueTypes().catch(handleError);
