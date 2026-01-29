---
name: jira
description: Interact with Jira - search issues, create/edit tickets, add comments, log work, transition status. Use when user asks about Jira tickets, issues, bugs, tasks, or project management.
---

# Jira Integration Skill

This skill provides full Jira integration through REST API scripts.

## Prerequisites

Set environment variables before using:
```bash
export JIRA_URL="https://your-domain.atlassian.net"
export JIRA_USER="your-email@example.com"
export JIRA_TOKEN="your-api-token"
```

## Available Operations

### 1. Search Issues (JQL)

Find issues using Jira Query Language.

```bash
node .claude/skills/jira/scripts/search.js "<JQL query>"
```

**Examples:**
- `"project = MYPROJ AND status = Open"`
- `"assignee = currentUser() AND sprint in openSprints()"`
- `"created >= -7d ORDER BY priority DESC"`

---

### 2. Get Issue Details

Retrieve full details for a specific issue.

```bash
node .claude/skills/jira/scripts/get-issue.js <ISSUE-KEY>
```

**Example:**
```bash
node .claude/skills/jira/scripts/get-issue.js PROJ-123
```

---

### 3. Create Issue

Create a new Jira issue.

```bash
node .claude/skills/jira/scripts/create-issue.js <PROJECT-KEY> <ISSUE-TYPE> "<SUMMARY>" ["<DESCRIPTION>"]
```

**Examples:**
```bash
node .claude/skills/jira/scripts/create-issue.js PROJ Bug "Login button not working" "Users cannot click the login button on mobile"
node .claude/skills/jira/scripts/create-issue.js PROJ Task "Update documentation"
```

---

### 4. Edit Issue

Update fields on an existing issue.

```bash
node .claude/skills/jira/scripts/edit-issue.js <ISSUE-KEY> <FIELD> "<VALUE>"
```

**Supported fields:** summary, description, priority, assignee, labels

**Examples:**
```bash
node .claude/skills/jira/scripts/edit-issue.js PROJ-123 summary "Updated title"
node .claude/skills/jira/scripts/edit-issue.js PROJ-123 priority High
node .claude/skills/jira/scripts/edit-issue.js PROJ-123 assignee "john@example.com"
node .claude/skills/jira/scripts/edit-issue.js PROJ-123 labels "bug,urgent"
```

---

### 5. Transition Issue

Move an issue through workflow (change status).

```bash
node .claude/skills/jira/scripts/transition-issue.js <ISSUE-KEY> "<TRANSITION-NAME>"
```

**Examples:**
```bash
node .claude/skills/jira/scripts/transition-issue.js PROJ-123 "In Progress"
node .claude/skills/jira/scripts/transition-issue.js PROJ-123 "Done"
```

Use `get-transitions.js` first to see available transitions.

---

### 6. Get Available Transitions

List available workflow transitions for an issue.

```bash
node .claude/skills/jira/scripts/get-transitions.js <ISSUE-KEY>
```

**Example:**
```bash
node .claude/skills/jira/scripts/get-transitions.js PROJ-123
```

---

### 7. Add Comment

Add a comment to an issue.

```bash
node .claude/skills/jira/scripts/add-comment.js <ISSUE-KEY> "<COMMENT>"
```

**Example:**
```bash
node .claude/skills/jira/scripts/add-comment.js PROJ-123 "Fixed in commit abc123. Ready for review."
```

---

### 8. Add Worklog

Log time spent on an issue.

```bash
node .claude/skills/jira/scripts/add-worklog.js <ISSUE-KEY> "<TIME-SPENT>" ["<COMMENT>"]
```

**Time format:** Use Jira notation (1h, 30m, 1d, 1w)

**Examples:**
```bash
node .claude/skills/jira/scripts/add-worklog.js PROJ-123 "2h"
node .claude/skills/jira/scripts/add-worklog.js PROJ-123 "1h 30m" "Code review and testing"
```

---

### 9. Get Remote Links

List external links (Confluence, GitHub, etc.) attached to an issue.

```bash
node .claude/skills/jira/scripts/get-remote-links.js <ISSUE-KEY>
```

**Example:**
```bash
node .claude/skills/jira/scripts/get-remote-links.js PROJ-123
```

---

### 10. List Projects

List all Jira projects you have access to.

```bash
node .claude/skills/jira/scripts/list-projects.js
```

---

### 11. Get Issue Types

List issue types available in a project (Bug, Task, Story, etc.).

```bash
node .claude/skills/jira/scripts/get-issue-types.js <PROJECT-KEY>
```

**Example:**
```bash
node .claude/skills/jira/scripts/get-issue-types.js PROJ
```

---

### 12. Get Create Metadata

Get fields required/available when creating an issue of a specific type.

```bash
node .claude/skills/jira/scripts/get-create-meta.js <PROJECT-KEY> <ISSUE-TYPE-ID>
```

**Example:**
```bash
node .claude/skills/jira/scripts/get-create-meta.js PROJ 10001
```

Use `get-issue-types.js` first to get the issue type ID.

---

### 13. Lookup User

Find a Jira user by name or email.

```bash
node .claude/skills/jira/scripts/lookup-user.js "<SEARCH-QUERY>"
```

**Examples:**
```bash
node .claude/skills/jira/scripts/lookup-user.js "john"
node .claude/skills/jira/scripts/lookup-user.js "john@example.com"
```

---

## Common JQL Examples

| Use Case | JQL Query |
|----------|-----------|
| My open issues | `assignee = currentUser() AND status != Done` |
| Recent bugs | `issuetype = Bug AND created >= -7d` |
| High priority | `priority in (High, Highest) AND status != Done` |
| Sprint backlog | `sprint in openSprints() AND status = "To Do"` |
| Unassigned | `assignee is EMPTY AND project = PROJ` |
| Updated today | `updated >= startOfDay()` |

## Error Handling

All scripts exit with code 1 on error and print error details. Common issues:
- **401 Unauthorized**: Check JIRA_USER and JIRA_TOKEN
- **404 Not Found**: Check issue key or project key exists
- **400 Bad Request**: Check field names and values are valid
