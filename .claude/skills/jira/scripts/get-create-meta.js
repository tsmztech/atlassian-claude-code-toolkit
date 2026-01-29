const { validateCredentials, jiraRequest, handleError } = require('./common');

// Validate credentials
validateCredentials();

// Get arguments
const projectKey = process.argv[2];
const issueTypeId = process.argv[3];

if (!projectKey || !issueTypeId) {
    console.error('Usage: node get-create-meta.js <PROJECT-KEY> <ISSUE-TYPE-ID>');
    console.error('');
    console.error('Example:');
    console.error('  node get-create-meta.js PROJ 10001');
    console.error('');
    console.error('Tip: Use get-issue-types.js to find the issue type ID');
    process.exit(1);
}

async function getCreateMeta() {
    const result = await jiraRequest('GET', `/rest/api/3/issue/createmeta/${projectKey}/issuetypes/${issueTypeId}`);

    console.log(`Create metadata for project ${projectKey}, issue type ID ${issueTypeId}:\n`);

    if (!result.fields || Object.keys(result.fields).length === 0) {
        console.log('No field metadata found.');
        return;
    }

    // Separate required and optional fields
    const requiredFields = [];
    const optionalFields = [];

    Object.entries(result.fields).forEach(([key, field]) => {
        const fieldInfo = {
            key: key,
            name: field.name,
            type: field.schema?.type || 'unknown',
            required: field.required || false
        };

        if (field.allowedValues) {
            fieldInfo.allowedValues = field.allowedValues.slice(0, 5).map(v => v.name || v.value || v.id);
            if (field.allowedValues.length > 5) {
                fieldInfo.allowedValues.push(`... and ${field.allowedValues.length - 5} more`);
            }
        }

        if (field.required) {
            requiredFields.push(fieldInfo);
        } else {
            optionalFields.push(fieldInfo);
        }
    });

    console.log('REQUIRED FIELDS:');
    console.log('-'.repeat(50));
    requiredFields.forEach(field => {
        console.log(`${field.name} (${field.key})`);
        console.log(`  Type: ${field.type}`);
        if (field.allowedValues) {
            console.log(`  Allowed values: ${field.allowedValues.join(', ')}`);
        }
        console.log('');
    });

    console.log('\nOPTIONAL FIELDS:');
    console.log('-'.repeat(50));
    optionalFields.slice(0, 15).forEach(field => {
        console.log(`${field.name} (${field.key})`);
        console.log(`  Type: ${field.type}`);
        if (field.allowedValues) {
            console.log(`  Allowed values: ${field.allowedValues.join(', ')}`);
        }
        console.log('');
    });

    if (optionalFields.length > 15) {
        console.log(`... and ${optionalFields.length - 15} more optional fields`);
    }
}

getCreateMeta().catch(handleError);
