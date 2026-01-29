const { validateCredentials, jiraRequest, handleError } = require('./common');

// Validate credentials
validateCredentials();

async function listProjects() {
    const result = await jiraRequest('GET', '/rest/api/3/project?expand=description,lead');

    if (!result || result.length === 0) {
        console.log('No projects found or you do not have access to any projects.');
        return;
    }

    console.log(`Found ${result.length} project(s):\n`);

    result.forEach(project => {
        console.log(`${project.key}: ${project.name}`);
        if (project.description) {
            console.log(`  Description: ${project.description}`);
        }
        if (project.lead?.displayName) {
            console.log(`  Lead: ${project.lead.displayName}`);
        }
        console.log(`  Type: ${project.projectTypeKey || 'Unknown'}`);
        console.log('');
    });
}

listProjects().catch(handleError);
