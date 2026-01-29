const { validateCredentials, jiraRequest, printIssue, handleError } = require('./common');

// Validate credentials
validateCredentials();

// Get JQL query from command line argument
const jql = process.argv[2] || 'project IS NOT EMPTY ORDER BY created DESC';

async function searchIssues() {
    const body = {
        jql: jql,
        maxResults: 20,
        fields: ['summary', 'status', 'assignee', 'priority', 'issuetype', 'reporter', 'created', 'updated']
    };

    const result = await jiraRequest('POST', '/rest/api/3/search/jql', body);

    if (result.issues.length === 0) {
        console.log('No issues found.');
        return;
    }

    console.log(`Found ${result.total} issue(s) (showing ${result.issues.length}):\n`);

    result.issues.forEach(issue => {
        printIssue(issue);
        console.log('');
    });
}

searchIssues().catch(handleError);
