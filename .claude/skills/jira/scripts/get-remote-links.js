const { validateCredentials, jiraRequest, handleError } = require('./common');

// Validate credentials
validateCredentials();

// Get issue key from command line argument
const issueKey = process.argv[2];

if (!issueKey) {
    console.error('Usage: node get-remote-links.js <ISSUE-KEY>');
    console.error('Example: node get-remote-links.js PROJ-123');
    process.exit(1);
}

async function getRemoteLinks() {
    const result = await jiraRequest('GET', `/rest/api/3/issue/${issueKey}/remotelink`);

    if (!result || result.length === 0) {
        console.log(`No remote links found for issue ${issueKey}`);
        return;
    }

    console.log(`Remote links for ${issueKey}:\n`);

    result.forEach((link, index) => {
        console.log(`${index + 1}. ${link.object?.title || 'Untitled'}`);
        console.log(`   URL: ${link.object?.url || 'No URL'}`);
        if (link.object?.summary) {
            console.log(`   Summary: ${link.object.summary}`);
        }
        if (link.application?.name) {
            console.log(`   Application: ${link.application.name}`);
        }
        if (link.relationship) {
            console.log(`   Relationship: ${link.relationship}`);
        }
        console.log('');
    });
}

getRemoteLinks().catch(handleError);
