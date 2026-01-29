const { validateCredentials, jiraRequest, printIssue, handleError } = require('./common');

// Validate credentials
validateCredentials();

// Get issue key from command line argument
const issueKey = process.argv[2];

if (!issueKey) {
    console.error('Usage: node get-issue.js <ISSUE-KEY>');
    console.error('Example: node get-issue.js PROJ-123');
    process.exit(1);
}

async function getIssue() {
    const issue = await jiraRequest('GET', `/rest/api/3/issue/${issueKey}`);

    printIssue(issue);

    // Print description if available
    if (issue.fields?.description) {
        console.log('\nDescription:');
        // Handle Atlassian Document Format (ADF)
        if (typeof issue.fields.description === 'object') {
            const content = issue.fields.description.content || [];
            content.forEach(block => {
                if (block.type === 'paragraph' && block.content) {
                    const text = block.content.map(c => c.text || '').join('');
                    console.log(`  ${text}`);
                }
            });
        } else {
            console.log(`  ${issue.fields.description}`);
        }
    }

    // Print labels if available
    if (issue.fields?.labels?.length > 0) {
        console.log(`\nLabels: ${issue.fields.labels.join(', ')}`);
    }

    // Print components if available
    if (issue.fields?.components?.length > 0) {
        const components = issue.fields.components.map(c => c.name).join(', ');
        console.log(`Components: ${components}`);
    }

    // Print fix versions if available
    if (issue.fields?.fixVersions?.length > 0) {
        const versions = issue.fields.fixVersions.map(v => v.name).join(', ');
        console.log(`Fix Versions: ${versions}`);
    }
}

getIssue().catch(handleError);
