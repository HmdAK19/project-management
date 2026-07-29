# Project Management Platform

A full-stack, role-aware project management application built with React,
TypeScript, Express, Prisma, and SQLite. Every registered user can create
private projects, becomes the project owner automatically, and can collaborate
with other registered users through project-scoped roles.

## Access model

The application deliberately has no platform-wide administrator role. Access is
isolated per project:

| Role   | Capabilities                                                                       |
| ------ | ---------------------------------------------------------------------------------- |
| Owner  | Full project control, deletion, role management, and ownership transfer            |
| Admin  | Project settings, members below admin level, boards, sprints, tasks, and documents |
| Member | Tasks, comments, and project documents                                             |
| Viewer | Read-only project and activity access                                              |

Authorization is enforced by the API as well as reflected in the interface.
Changing a URL or calling an endpoint directly does not bypass project
membership checks.

## Highlights

- Public account registration with secure password hashing and refresh-token rotation
- Private projects with automatic owner membership
- Project-level RBAC and dedicated 403 experience
- Member role management with hierarchy safeguards
- Atomic ownership transfer that synchronizes the project lead
- Self-service project exit with immediate access revocation
- Kanban boards, sprints, backlog, timeline, issues, documents, and activity history
- Responsive RTL/LTR interface with light and dark themes
- Integration coverage for owner, admin, member, viewer, and non-member scenarios

## Development

Requirements: Node.js 20+ and npm.

```bash
npm install
cd server
npm install
cp .env.example .env
npm run migrate:deploy
npm run dev
```

In a second terminal:

```bash
npm run dev
```

The frontend runs at `http://localhost:5173` and the API at
`http://localhost:4000`.

## Verification

Frontend:

```bash
npm run lint
npm run build
```

Backend:

```bash
cd server
npm run build
npm run test:rbac
```

The RBAC integration test creates isolated users and a temporary project,
verifies every permission boundary, transfers ownership, checks immediate
access revocation, and removes the temporary project.
