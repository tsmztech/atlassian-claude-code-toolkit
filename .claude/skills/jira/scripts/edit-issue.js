const { validateCredentials, jiraRequest, handleError } = require('./common');

// Validate credentials
validateCredentials();

// Get arguments
const issueKey = process.argv[2];
const field = process.argv[3];
const value = process.argv[4];

if (!issueKey || !field || !value) {
    console.error('Usage: node edit-issue.js <ISSUE-KEY> <FIELD> "<VALUE>"');
    console.error('');
    console.error('Supported fields: summary, description, priority, assignee, labels');
    console.error('');
    console.error('Examples:');
    console.error('  node edit-issue.js PROJ-123 summary "New title"');
    console.error('  node edit-issue.js PROJ-123 priority High');
    console.error('  node edit-issue.js PROJ-123 assignee "john@example.com"');
    console.error('  node edit-issue.js PROJ-123 labels "bug,urgent,frontend"');
    process.exit(1);
}

async function editIssue() {
    const body = { fields: {} };

    switch (field.toLowerCase()) {
        case 'summary':
            body.fields.summary = value;
            break;

        case 'description':
            body.fields.description = {
                type: 'doc',
                version: 1,
                content: [
                    {
                        type: 'paragraph',
                        content: [
                            {
                                type: 'text',
                                text: value
                            }
                        ]
                    }
                ]
            };
            break;

        case 'priority':
            body.fields.priority = { name: value };
            break;

        case 'assignee':
            // Need to look up account ID first
            const users = await jiraRequest('GET', `/rest/api/3/user/search?query=${encodeURIComponent(value)}`);
            if (users.length === 0) {
                throw new Error(`User not found: ${value}`);
            }
            body.fields.assignee = { accountId: users[0].accountId };
            break;

        case 'labels':
            body.fields.labels = value.split(',').map(l => l.trim());
            break;

        default:
            console.error(`Unsupported field: ${field}`);
            console.error('Supported fields: summary, description, priority, assignee, labels');
            process.exit(1);
    }

    await jiraRequest('PUT', `/rest/api/3/issue/${issueKey}`, body);

    console.log(`Issue ${issueKey} updated successfully!`);
    console.log(`  Field: ${field}`);
    console.log(`  New value: ${value}`);
}

editIssue().catch(handleError);
