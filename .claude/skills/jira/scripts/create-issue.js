const { validateCredentials, jiraRequest, handleError } = require('./common');

// Validate credentials
validateCredentials();

// Get arguments
const projectKey = process.argv[2];
const issueType = process.argv[3];
const summary = process.argv[4];
const description = process.argv[5] || '';

if (!projectKey || !issueType || !summary) {
    console.error('Usage: node create-issue.js <PROJECT-KEY> <ISSUE-TYPE> "<SUMMARY>" ["<DESCRIPTION>"]');
    console.error('');
    console.error('Examples:');
    console.error('  node create-issue.js PROJ Bug "Login button broken" "Cannot click on mobile"');
    console.error('  node create-issue.js PROJ Task "Update docs"');
    process.exit(1);
}

async function createIssue() {
    const body = {
        fields: {
            project: {
                key: projectKey
            },
            issuetype: {
                name: issueType
            },
            summary: summary
        }
    };

    // Add description if provided (in Atlassian Document Format)
    if (description) {
        body.fields.description = {
            type: 'doc',
            version: 1,
            content: [
                {
                    type: 'paragraph',
                    content: [
                        {
                            type: 'text',
                            text: description
                        }
                    ]
                }
            ]
        };
    }

    const result = await jiraRequest('POST', '/rest/api/3/issue', body);

    console.log(`Issue created successfully!`);
    console.log(`  Key: ${result.key}`);
    console.log(`  ID: ${result.id}`);
    console.log(`  URL: ${process.env.JIRA_URL}/browse/${result.key}`);
}

createIssue().catch(handleError);
