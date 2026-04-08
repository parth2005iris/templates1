export const docs = [
  {
    id: 1,
    slug: "introduction",
    section: "Getting Started",
    title: "Introduction",
    description: "What is Flowdesk and why you should use it.",
    content: `# Introduction

Welcome to **Flowdesk** — the project management tool built for modern teams. Flowdesk helps you plan, track, and ship work faster without the overhead of traditional tools.

## What is Flowdesk?

Flowdesk is a lightweight project management platform that combines task tracking, team collaboration, and reporting into one clean interface. Whether you're a solo developer or a team of 50, Flowdesk adapts to how you work.

## Key Concepts

### Workspaces
A workspace is your top-level container. Think of it as your company or organization. All your projects, members, and settings live inside a workspace.

### Projects
Projects are where work happens. Each project has its own board, backlog, and settings. You can create as many projects as you need inside a workspace.

### Tasks
Tasks are the individual units of work. Each task can have:
- A title and description
- An assignee
- A due date
- A status (Todo, In Progress, Done)
- Labels and priority

### Views
Flowdesk gives you multiple ways to look at your work:
- **Board view** — Kanban-style columns
- **List view** — Flat list of all tasks
- **Timeline view** — Gantt-style calendar

## Who is Flowdesk for?

Flowdesk works best for:
- Software development teams
- Design and creative agencies
- Product teams
- Freelancers managing multiple clients

## Next Steps

Ready to get started? Head to the [Quick Start](/quick-start) guide to create your first project in under 5 minutes.`
  },
  {
    id: 2,
    slug: "quick-start",
    section: "Getting Started",
    title: "Quick Start",
    description: "Get up and running with Flowdesk in 5 minutes.",
    content: `# Quick Start

Get your first project running in under 5 minutes.

## Step 1: Create an Account

Go to [flowdesk.io](https://flowdesk.io) and sign up with your email or Google account. No credit card required.

## Step 2: Create a Workspace

After signing in, you'll be prompted to create a workspace. Give it your company or team name. You can always rename it later.

## Step 3: Invite Your Team

Go to **Settings → Members** and invite teammates by email. They'll receive an invite link and can join instantly.

## Step 4: Create Your First Project

Click **New Project** in the left sidebar. Give it a name and choose a template:
- **Blank** — Start from scratch
- **Software Sprint** — Pre-loaded with common dev workflow stages
- **Bug Tracker** — Optimized for tracking issues
- **Content Calendar** — For marketing and content teams

## Step 5: Add Tasks

Click **+ New Task** in any column. Add a title, assign it to someone, and set a due date. That's it — you're tracking work.

## Keyboard Shortcuts

| Action | Shortcut |
|--------|----------|
| New task | N |
| Search | Cmd + K |
| Toggle sidebar | [ |
| Switch view | V |

## What's Next?

- Learn about [Integrations](/integrations) to connect your existing tools
- Read about [Permissions](/permissions) to control team access
- Check the [API Reference](/api-reference) to build on top of Flowdesk`
  },
  {
    id: 3,
    slug: "installation",
    section: "Getting Started",
    title: "Installation",
    description: "Install the Flowdesk CLI and desktop app.",
    content: `# Installation

Flowdesk works in the browser, but we also offer a CLI and desktop app for power users.

## Browser

No installation needed. Just go to [app.flowdesk.io](https://app.flowdesk.io) and sign in.

Supported browsers:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Desktop App

Download the desktop app for a native experience with offline support.

\`\`\`bash
# macOS (Homebrew)
brew install --cask flowdesk

# Or download directly from
https://flowdesk.io/download
\`\`\`

Available for:
- macOS 12+
- Windows 10+
- Ubuntu 20.04+

## CLI

The Flowdesk CLI lets you manage tasks from your terminal.

\`\`\`bash
# Install via npm
npm install -g @flowdesk/cli

# Or via pip
pip install flowdesk-cli
\`\`\`

### Authenticate

\`\`\`bash
flowdesk login
\`\`\`

This opens a browser window to complete authentication. Your token is stored securely in your system keychain.

### Basic CLI Usage

\`\`\`bash
# List your projects
flowdesk projects list

# Create a new task
flowdesk task create --project "My Project" --title "Fix login bug"

# List tasks assigned to you
flowdesk tasks --assigned-to me
\`\`\`

## VS Code Extension

Install the Flowdesk extension from the VS Code marketplace to see and update your tasks without leaving your editor.

Search for **"Flowdesk"** in the Extensions panel or run:

\`\`\`bash
code --install-extension flowdesk.flowdesk-vscode
\`\`\``
  },
  {
    id: 4,
    slug: "projects",
    section: "Core Concepts",
    title: "Projects",
    description: "How to create and manage projects in Flowdesk.",
    content: `# Projects

Projects are where your team's work lives. Each project is isolated with its own tasks, members, and settings.

## Creating a Project

1. Click **New Project** in the sidebar
2. Enter a project name
3. Choose a template or start blank
4. Set visibility (private or workspace-wide)
5. Click **Create**

## Project Templates

Flowdesk ships with several built-in templates:

### Software Sprint
Pre-configured with columns: **Backlog → Todo → In Progress → In Review → Done**

Best for: Engineering teams running sprints

### Bug Tracker
Columns: **Reported → Triaged → In Progress → Fixed → Closed**

Best for: QA teams and bug management

### Content Calendar
Columns: **Ideas → Writing → Review → Scheduled → Published**

Best for: Marketing and content teams

## Project Settings

Access settings via **Project → Settings** in the top nav.

### General
- Rename the project
- Change the project icon and color
- Archive or delete the project

### Members
Add or remove project members. Note: workspace admins always have access to all projects.

### Workflow
Customize your columns and statuses. You can:
- Add new columns
- Rename existing columns
- Reorder columns
- Set a column as the "done" state (tasks here count toward completion %)

## Archiving vs Deleting

**Archive**: Hides the project from the sidebar but preserves all data. You can unarchive at any time.

**Delete**: Permanently removes the project and all its tasks. This cannot be undone.

We recommend archiving over deleting.`
  },
  {
    id: 5,
    slug: "tasks",
    section: "Core Concepts",
    title: "Tasks",
    description: "Creating, assigning, and managing tasks.",
    content: `# Tasks

Tasks are the core unit of work in Flowdesk.

## Creating a Task

There are several ways to create a task:

- Press **N** anywhere in a project
- Click **+ New Task** at the bottom of any column
- Use the CLI: \`flowdesk task create\`
- Via the API: \`POST /api/tasks\`

## Task Fields

### Title
Keep it short and action-oriented. Good: "Fix login redirect bug". Bad: "Login".

### Description
Supports Markdown. Use it to add context, acceptance criteria, or reproduction steps.

### Assignee
Assign to one team member. For tasks needing multiple people, use sub-tasks.

### Status
Tasks move through your project's configured workflow columns.

### Priority
Four levels: **Urgent**, **High**, **Medium**, **Low**. Affects sort order in list view.

### Due Date
Set a deadline. Overdue tasks are highlighted in red across all views.

### Labels
Flexible tags for filtering. Examples: \`bug\`, \`feature\`, \`frontend\`, \`blocked\`.

## Sub-tasks

Break large tasks into smaller pieces with sub-tasks. A task's completion percentage is calculated from its sub-tasks.

\`\`\`
Parent Task: "Redesign onboarding flow"
  ├── Sub-task: "Wireframe new screens"
  ├── Sub-task: "Write copy"
  └── Sub-task: "Implement in code"
\`\`\`

## Comments and Activity

Every task has a comment thread. Use @ mentions to notify teammates. The activity log tracks all changes to the task.

## Linking Tasks

Reference other tasks with #TASK-ID in any text field. Flowdesk will auto-link them.`
  },
  {
    id: 6,
    slug: "integrations",
    section: "Core Concepts",
    title: "Integrations",
    description: "Connect Flowdesk with your existing tools.",
    content: `# Integrations

Flowdesk connects with the tools your team already uses.

## Available Integrations

### GitHub
Sync pull requests and commits with Flowdesk tasks.

- Link a PR to a task — status updates automatically
- Auto-close tasks when a PR is merged
- See recent commits on a task's activity feed

**Setup:** Go to Settings → Integrations → GitHub → Connect

### Slack
Get notified in Slack when tasks change.

- Task assigned to you → DM in Slack
- Task status changed → post to a channel
- Daily digest of your open tasks

**Setup:** Go to Settings → Integrations → Slack → Connect

### Figma
Embed Figma frames directly in task descriptions.

Paste any Figma URL in a task description and it will render as an interactive embed.

### Google Drive
Attach Google Docs, Sheets, and Slides to tasks.

### Zapier
Connect Flowdesk to 5,000+ apps via Zapier.

Example automations:
- New task in Flowdesk → create row in Google Sheets
- Form submission in Typeform → create task in Flowdesk
- Task completed → send email via Gmail

## Webhooks

For custom integrations, use webhooks to receive real-time events.

\`\`\`json
{
  "event": "task.status_changed",
  "task_id": "TASK-123",
  "project_id": "proj_abc",
  "old_status": "In Progress",
  "new_status": "Done",
  "timestamp": "2026-04-08T10:30:00Z"
}
\`\`\`

Configure webhooks in **Settings → Integrations → Webhooks**.`
  },
  {
    id: 7,
    slug: "api-reference",
    section: "API",
    title: "API Reference",
    description: "REST API reference for Flowdesk.",
    content: `# API Reference

The Flowdesk REST API lets you build on top of Flowdesk programmatically.

## Base URL

\`\`\`
https://api.flowdesk.io/v1
\`\`\`

## Authentication

All API requests require a Bearer token in the Authorization header.

\`\`\`bash
curl https://api.flowdesk.io/v1/projects \\
  -H "Authorization: Bearer YOUR_API_KEY"
\`\`\`

Get your API key from **Settings → API → Generate Key**.

## Rate Limits

| Plan | Requests/minute |
|------|----------------|
| Free | 60 |
| Pro | 500 |
| Enterprise | Unlimited |

## Endpoints

### Projects

\`\`\`
GET    /projects          List all projects
POST   /projects          Create a project
GET    /projects/:id      Get a project
PATCH  /projects/:id      Update a project
DELETE /projects/:id      Delete a project
\`\`\`

### Tasks

\`\`\`
GET    /tasks             List tasks
POST   /tasks             Create a task
GET    /tasks/:id         Get a task
PATCH  /tasks/:id         Update a task
DELETE /tasks/:id         Delete a task
\`\`\`

## Example: Create a Task

\`\`\`bash
curl -X POST https://api.flowdesk.io/v1/tasks \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "title": "Fix login bug",
    "project_id": "proj_abc123",
    "assignee_id": "user_xyz",
    "priority": "high",
    "due_date": "2026-04-15"
  }'
\`\`\`

## Response Format

All responses return JSON.

\`\`\`json
{
  "id": "task_abc123",
  "title": "Fix login bug",
  "status": "Todo",
  "priority": "high",
  "assignee": {
    "id": "user_xyz",
    "name": "Alex Rivera",
    "email": "alex@company.com"
  },
  "created_at": "2026-04-08T10:00:00Z"
}
\`\`\``
  },
  {
    id: 8,
    slug: "permissions",
    section: "API",
    title: "Permissions",
    description: "User roles and access control in Flowdesk.",
    content: `# Permissions

Flowdesk uses a role-based access control system at both the workspace and project level.

## Workspace Roles

### Owner
- Full access to everything
- Can delete the workspace
- Can manage billing
- Only one owner per workspace

### Admin
- Can manage members and roles
- Can create and delete projects
- Can access all projects regardless of visibility
- Cannot delete the workspace or change billing

### Member
- Can access projects they're added to
- Can create tasks, comment, and update status
- Cannot manage workspace settings

### Guest
- Read-only access to specific projects
- Cannot create or edit tasks
- Cannot see private projects they haven't been invited to

## Project-Level Roles

Within a project, you can override workspace roles:

| Permission | Viewer | Editor | Manager |
|------------|--------|--------|---------|
| View tasks | ✓ | ✓ | ✓ |
| Create tasks | | ✓ | ✓ |
| Edit any task | | ✓ | ✓ |
| Delete tasks | | | ✓ |
| Change workflow | | | ✓ |
| Archive project | | | ✓ |

## Setting Permissions

Go to **Project → Settings → Members** to set project-level roles.

Go to **Workspace Settings → Members** to set workspace-level roles.

## SSO and SCIM

Enterprise plans support SSO via SAML 2.0 and SCIM for automated user provisioning. Contact support to enable.`
  }
];

export const sections = [...new Set(docs.map(d => d.section))];
