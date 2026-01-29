const { validateCredentials, jiraRequest, handleError } = require('./common');

// Validate credentials
validateCredentials();

// Get arguments
const issueKey = process.argv[2];
const comment = process.argv[3];

if (!issueKey || !comment) {
    console.error('Usage: node add-comment.js <ISSUE-KEY> "<COMMENT>"');
    console.error('');
    console.error('Example:');
    console.error('  node add-comment.js PROJ-123 "Fixed in commit abc123. Ready for review."');
    process.exit(1);
}

async function addComment() {
    // Comment body in Atlassian Document Format (ADF)
    const body = {
        body: {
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
        }
    };

    const result = await jiraRequest('POST', `/rest/api/3/issue/${issueKey}/comment`, body);

    console.log(`Comment added to ${issueKey} successfully!`);
    console.log(`  Comment ID: ${result.id}`);
    console.log(`  Author: ${result.author?.displayName || 'Unknown'}`);
    console.log(`  Created: ${new Date(result.created).toLocaleString()}`);
}

addComment().catch(handleError);
