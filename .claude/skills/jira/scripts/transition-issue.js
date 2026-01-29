const { validateCredentials, jiraRequest, handleError } = require('./common');

// Validate credentials
validateCredentials();

// Get arguments
const issueKey = process.argv[2];
const transitionName = process.argv[3];

if (!issueKey || !transitionName) {
    console.error('Usage: node transition-issue.js <ISSUE-KEY> "<TRANSITION-NAME>"');
    console.error('');
    console.error('Examples:');
    console.error('  node transition-issue.js PROJ-123 "In Progress"');
    console.error('  node transition-issue.js PROJ-123 "Done"');
    console.error('');
    console.error('Tip: Use get-transitions.js to see available transitions for an issue');
    process.exit(1);
}

async function transitionIssue() {
    // First, get available transitions
    const transitionsResult = await jiraRequest('GET', `/rest/api/3/issue/${issueKey}/transitions`);

    // Find the transition by name (case-insensitive)
    const transition = transitionsResult.transitions.find(
        t => t.name.toLowerCase() === transitionName.toLowerCase()
    );

    if (!transition) {
        console.error(`Transition "${transitionName}" not found for issue ${issueKey}`);
        console.error('');
        console.error('Available transitions:');
        transitionsResult.transitions.forEach(t => {
            console.error(`  - ${t.name} (ID: ${t.id})`);
        });
        process.exit(1);
    }

    // Perform the transition
    const body = {
        transition: {
            id: transition.id
        }
    };

    await jiraRequest('POST', `/rest/api/3/issue/${issueKey}/transitions`, body);

    console.log(`Issue ${issueKey} transitioned successfully!`);
    console.log(`  Transition: ${transition.name}`);
    console.log(`  New status: ${transition.to?.name || 'Unknown'}`);
}

transitionIssue().catch(handleError);
