const { validateCredentials, jiraRequest, handleError } = require('./common');

// Validate credentials
validateCredentials();

// Get search query from command line argument
const searchQuery = process.argv[2];

if (!searchQuery) {
    console.error('Usage: node lookup-user.js "<SEARCH-QUERY>"');
    console.error('');
    console.error('Examples:');
    console.error('  node lookup-user.js "john"');
    console.error('  node lookup-user.js "john@example.com"');
    process.exit(1);
}

async function lookupUser() {
    const result = await jiraRequest('GET', `/rest/api/3/user/search?query=${encodeURIComponent(searchQuery)}`);

    if (!result || result.length === 0) {
        console.log(`No users found matching "${searchQuery}"`);
        return;
    }

    console.log(`Found ${result.length} user(s) matching "${searchQuery}":\n`);

    result.forEach(user => {
        console.log(`${user.displayName}`);
        console.log(`  Account ID: ${user.accountId}`);
        if (user.emailAddress) {
            console.log(`  Email: ${user.emailAddress}`);
        }
        console.log(`  Active: ${user.active ? 'Yes' : 'No'}`);
        console.log(`  Account Type: ${user.accountType || 'Unknown'}`);
        console.log('');
    });
}

lookupUser().catch(handleError);
