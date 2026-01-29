const { validateCredentials, jiraRequest, handleError } = require('./common');

// Validate credentials
validateCredentials();

// Get issue key from command line argument
const issueKey = process.argv[2];

if (!issueKey) {
    console.error('Usage: node get-transitions.js <ISSUE-KEY>');
    console.error('Example: node get-transitions.js PROJ-123');
    process.exit(1);
}

async function getTransitions() {
    const result = await jiraRequest('GET', `/rest/api/3/issue/${issueKey}/transitions`);

    if (result.transitions.length === 0) {
        console.log(`No transitions available for issue ${issueKey}`);
        return;
    }

    console.log(`Available transitions for ${issueKey}:\n`);

    result.transitions.forEach(transition => {
        console.log(`  ${transition.name}`);
        console.log(`    ID: ${transition.id}`);
        console.log(`    To status: ${transition.to?.name || 'Unknown'}`);
        if (transition.to?.description) {
            console.log(`    Description: ${transition.to.description}`);
        }
        console.log('');
    });
}

getTransitions().catch(handleError);
