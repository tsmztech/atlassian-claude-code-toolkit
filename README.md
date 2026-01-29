# Atlassian Claude Code Toolkit

A comprehensive Atlassian integration for [Claude Code](https://code.claude.com/docs/en/overview) that provides full REST API capabilities through natural language.

## Available Integrations

| Skill | Status | Description |
|-------|--------|-------------|
| **Jira** | Available | Full Jira Cloud integration - search, create, edit, transition issues |
| **Confluence** | Coming Soon | Page management, search, content creation |
| **Bitbucket** | Coming Soon | Repository management, PRs, code review |

## Jira Skill Features

- **Search Issues** - Query issues using JQL (Jira Query Language)
- **Get Issue Details** - Retrieve full issue information
- **Create Issues** - Create new bugs, tasks, stories, etc.
- **Edit Issues** - Update summary, description, priority, assignee, labels
- **Transition Issues** - Move issues through workflow states
- **Add Comments** - Add comments to issues
- **Log Work** - Record time spent on issues
- **List Projects** - View accessible Jira projects
- **Get Issue Types** - List available issue types per project
- **Lookup Users** - Find users by name or email
- **Remote Links** - View external links on issues

## Installation

### Option 1: Copy the Entire .claude Folder

For new projects or to get all integrations, copy the entire `.claude/` folder to your project root:

```
your-project/
└── .claude/          <- Copy this folder from the toolkit
```

### Option 2: Copy Individual Skills

To add only specific integrations, copy the skill folder to your project's `.claude/skills/` directory:

```
your-project/
└── .claude/
    └── skills/
        └── jira/     <- Copy from toolkit's .claude/skills/jira/
```

## Configuration

### Setting Environment Variables

You need to configure the following environment variables:

| Variable | Description | Example |
|----------|-------------|---------|
| `JIRA_URL` | Your Jira Cloud URL | `https://your-domain.atlassian.net` |
| `JIRA_USER` | Your Atlassian account email | `your-email@example.com` |
| `JIRA_TOKEN` | Your Atlassian API token | `your-api-token` |

Choose one of the following methods to set these variables:

---

#### Method 1: Windows System Environment Variables (Recommended for Windows)

**Via Settings UI:**

1. Press `Win + R`, type `sysdm.cpl`, press Enter
2. Go to **Advanced** tab → **Environment Variables**
3. Under "User variables", click **New**
4. Add each variable:
   - Variable name: `JIRA_URL`
   - Variable value: `https://your-domain.atlassian.net`
5. Repeat for `JIRA_USER` and `JIRA_TOKEN`
6. Click **OK** and restart your terminal

**Via PowerShell (permanent):**

```powershell
[System.Environment]::SetEnvironmentVariable('JIRA_URL', 'https://your-domain.atlassian.net', 'User')
[System.Environment]::SetEnvironmentVariable('JIRA_USER', 'your-email@example.com', 'User')
[System.Environment]::SetEnvironmentVariable('JIRA_TOKEN', 'your-api-token', 'User')
```

Restart your terminal after running these commands.

---

#### Method 2: PowerShell Profile (Windows)

Add to your PowerShell profile for automatic loading:

```powershell
# Open your profile in notepad
notepad $PROFILE

# Add these lines to the file:
$env:JIRA_URL = "https://your-domain.atlassian.net"
$env:JIRA_USER = "your-email@example.com"
$env:JIRA_TOKEN = "your-api-token"
```

Save and restart PowerShell.

---

#### Method 3: Shell Profile (macOS/Linux) - Recommended for Mac/Linux

Add to your shell profile (`~/.zshrc` for Zsh or `~/.bashrc` for Bash):

```bash
# Open your profile
nano ~/.zshrc    # or ~/.bashrc for Bash

# Add these lines:
export JIRA_URL="https://your-domain.atlassian.net"
export JIRA_USER="your-email@example.com"
export JIRA_TOKEN="your-api-token"
```

Apply changes:

```bash
source ~/.zshrc    # or source ~/.bashrc
```

---

#### Method 4: Git Bash on Windows

Add to your Git Bash profile (`~/.bash_profile` or `~/.bashrc`):

```bash
# Open profile
nano ~/.bash_profile

# Add these lines:
export JIRA_URL="https://your-domain.atlassian.net"
export JIRA_USER="your-email@example.com"
export JIRA_TOKEN="your-api-token"
```

Restart Git Bash or run `source ~/.bash_profile`.

---

### Getting Your Atlassian API Token

1. Go to [Atlassian Account Settings](https://id.atlassian.com/manage-profile/security/api-tokens)
2. Click **Create API token**
3. Give it a label (e.g., "Claude Code")
4. Copy the token and save it securely

### Verify Setup

Test your connection by asking Claude:

> Show me all Jira projects I have access to

## Usage Examples

Once installed, Claude will automatically use the Jira skill when you ask about Jira-related tasks:

### Searching Issues

```
Search for open bugs assigned to me
Find all high priority issues in project MYPROJ
Show issues created in the last 7 days
```

### Creating Issues

```
Create a bug in MYPROJ: "Login button not working on mobile"
Create a task in MYPROJ with summary "Update documentation" and description "Add API examples"
```

### Managing Issues

```
Show me the details of MYPROJ-123
Update MYPROJ-123 priority to High
Add labels "urgent" and "frontend" to MYPROJ-123
Move MYPROJ-123 to In Progress
```

### Comments and Time Tracking

```
Add a comment to MYPROJ-123: "Fixed in commit abc123"
Log 2 hours on MYPROJ-123 with comment "Code review"
```

### Discovery

```
What issue types are available in project MYPROJ?
Find the Jira user with email john@example.com
What transitions are available for MYPROJ-123?
```

## Project Structure

```
.claude/skills/
├── jira/                        # Jira integration (Available)
│   ├── SKILL.md
│   └── scripts/
│       ├── common.js
│       ├── search.js
│       ├── get-issue.js
│       ├── create-issue.js
│       ├── edit-issue.js
│       ├── transition-issue.js
│       ├── get-transitions.js
│       ├── add-comment.js
│       ├── add-worklog.js
│       ├── get-remote-links.js
│       ├── list-projects.js
│       ├── get-issue-types.js
│       ├── get-create-meta.js
│       └── lookup-user.js
│
├── confluence/                  # Coming Soon
│
└── bitbucket/                   # Coming Soon
```

## Common JQL Examples

| Use Case | JQL Query |
|----------|-----------|
| My open issues | `assignee = currentUser() AND status != Done` |
| Recent bugs | `issuetype = Bug AND created >= -7d` |
| High priority | `priority in (High, Highest) AND status != Done` |
| Sprint backlog | `sprint in openSprints() AND status = "To Do"` |
| Unassigned | `assignee is EMPTY AND project = PROJ` |
| Updated today | `updated >= startOfDay()` |

## API Reference

This project uses the official Atlassian REST APIs:

- [Jira Cloud REST API v3](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro/)
- [Confluence Cloud REST API](https://developer.atlassian.com/cloud/confluence/rest/v2/intro/) (Coming Soon)
- [Bitbucket Cloud REST API](https://developer.atlassian.com/cloud/bitbucket/rest/intro/) (Coming Soon)

### Jira Endpoints Used

| Operation | Endpoint |
|-----------|----------|
| Search | `POST /rest/api/3/search/jql` |
| Get Issue | `GET /rest/api/3/issue/{issueIdOrKey}` |
| Create Issue | `POST /rest/api/3/issue` |
| Edit Issue | `PUT /rest/api/3/issue/{issueIdOrKey}` |
| Transitions | `GET/POST /rest/api/3/issue/{issueIdOrKey}/transitions` |
| Comments | `POST /rest/api/3/issue/{issueIdOrKey}/comment` |
| Worklogs | `POST /rest/api/3/issue/{issueIdOrKey}/worklog` |
| Projects | `GET /rest/api/3/project` |
| Users | `GET /rest/api/3/user/search` |

## Troubleshooting

### Authentication Errors (401)

- Verify `JIRA_URL` is correct (e.g., `https://your-domain.atlassian.net`)
- Check that `JIRA_USER` is your email address
- Ensure `JIRA_TOKEN` is a valid API token (not your password)

### Not Found Errors (404)

- Verify the issue key or project key exists
- Check you have permission to access the resource

### Bad Request Errors (400)

- Check field names and values are valid
- Use `get-create-meta.js` to see available fields

### Skill Not Triggered

- Ensure the skill folder is at `.claude/skills/jira/`
- Check that `SKILL.md` exists and has valid frontmatter

### Environment Variables Not Found

- Restart your terminal after setting variables
- Verify with `echo $JIRA_URL` (Mac/Linux) or `echo %JIRA_URL%` (Windows CMD) or `$env:JIRA_URL` (PowerShell)

## Requirements

- Node.js 14+
- Atlassian Cloud instance (Jira, Confluence, Bitbucket)
- Atlassian API token

## Roadmap

- [x] Jira integration
- [ ] Confluence integration
- [ ] Bitbucket integration
- [ ] Cross-product linking (e.g., link Jira issues to Confluence pages)

## License

MIT License - see [LICENSE](LICENSE) for details.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Acknowledgments

- Built for [Claude Code](https://code.claude.com/docs/en/overview) by Anthropic
- Uses the [Atlassian REST APIs](https://developer.atlassian.com/cloud/)
