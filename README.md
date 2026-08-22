# Project Management Platform

A portfolio-focused project management frontend built with React and
TypeScript. It provides a responsive workspace for planning projects, managing
agile workflows, collaborating with project members, and tracking delivery
across boards, sprints, backlogs, timelines, and reports.

**[View the live demo](https://project-management-psi-wheat.vercel.app/)**

The application is designed around project-scoped access control: each project
has its own owner, administrators, members, and viewers. The interface adapts
to the current user's permissions and includes dedicated protected-route and
access-denied experiences.

> This repository contains the frontend application. Its supporting Express
> API is maintained in the separate
> [project-management-api](https://github.com/HmdAK19/project-management-api)
> repository so this repository can stay focused on frontend architecture and
> user experience.

## Key features

- Account registration, sign-in, protected routes, and session restoration
- Private projects with project-scoped role-based access control (RBAC)
- Owner, admin, member, and viewer roles with permission-aware navigation
- Project creation, editing, deletion, member management, and ownership transfer
- Kanban boards with task creation, editing, assignment, and drag-and-drop movement
- Sprint planning, sprint lifecycle management, and backlog workflows
- Project dashboard, analytics, timeline, issue list, and activity history
- Project document library with creation, editing, filtering, and deletion
- Responsive layouts for desktop, tablet, and mobile screens
- Persian and English localization with automatic RTL/LTR layout support
- Light and dark themes with persisted user preferences
- Progressive Web App support, installability, update prompts, and network status feedback
- Optimistic updates, centralized API error handling, token refresh, and request retry handling
- Virtualized lists, grids, and tables for larger data sets
- Unit, integration, and end-to-end test coverage for important UI behavior

## Access model

The platform intentionally has no global administrator. Permissions are scoped
to individual projects.

| Role   | Typical capabilities                                                                         |
| ------ | -------------------------------------------------------------------------------------------- |
| Owner  | Full project control, deletion, role management, and ownership transfer                      |
| Admin  | Project settings, member management below admin level, boards, sprints, tasks, and documents |
| Member | Project access, task workflows, documents, and activity history                              |
| Viewer | Read-only project and activity access                                                        |

The frontend uses permission-aware routes and controls. The companion API is
responsible for enforcing the same authorization rules at the data boundary.

## Frontend architecture

The codebase follows a feature-based structure. Each domain keeps its own
components, pages, hooks, services, API definitions, types, translations, and
domain logic close together.

```text
src/
|- app/               # application shell, routes, providers, store, theme, and PWA
|- features/          # auth, projects, boards, tasks, sprints, backlog, members, and more
|- shared/            # reusable API, UI, form, feedback, layout, and utility modules
|- test/              # shared test setup, mocks, render helpers, and factories
`- main.tsx            # application entry point
```

Notable implementation decisions include:

- TanStack Query for server state, caching, invalidation, and optimistic updates
- Redux Toolkit for focused client state such as active project and board selection
- Axios interceptors for access tokens, refresh-token coordination, and API errors
- React Router lazy-loaded routes for feature-level code splitting
- Material UI with a custom theme, responsive layouts, and bidirectional styling
- React Hook Form and Yup for typed form state and validation
- i18next for feature-level Persian and English translations
- Vitest, Testing Library, MSW, and Playwright for automated verification

## Technology stack

| Area           | Technologies                                        |
| -------------- | --------------------------------------------------- |
| Core           | React 19, TypeScript, Vite                          |
| UI             | Material UI, Emotion, Lucide React, Framer Motion   |
| Data and state | TanStack Query, Redux Toolkit, Redux Persist, Axios |
| Forms          | React Hook Form, Yup                                |
| Routing        | React Router                                        |
| Interaction    | Hello Pangea DnD, React Virtuoso                    |
| Localization   | i18next, React i18next, date-fns, date-fns-jalali   |
| PWA            | vite-plugin-pwa, Workbox                            |
| Testing        | Vitest, Testing Library, MSW, Playwright            |
| Quality        | ESLint, Prettier, TypeScript                        |

## Getting started

### Prerequisites

- Node.js 20 or newer
- npm
- The [companion API](https://github.com/HmdAK19/project-management-api) running
  locally on port `4000`, or another compatible API URL

### Installation

```bash
git clone https://github.com/HmdAK19/project-management.git
cd project-management
npm install
```

Create the local runtime configuration from the tracked example, then adjust
the API address when necessary:

```bash
cp public/config.example.json public/config.json
```

The application loads `public/config.json` at startup:

```json
{
  "apiBaseUrl": "http://localhost:4000/api"
}
```

For a deployed build, update `config.json` next to `index.html`; rebuilding the
application is not required. Serve this file with `Cache-Control: no-store` (the
application also requests it without using the browser cache).
The `apiBaseUrl` setting is required; there is no build-time environment
fallback.

### Vercel deployment

Add `API_BASE_URL` in **Project Settings → Environment Variables** for each
Vercel environment that you use. It must be an HTTPS URL for the deployed API
(or a root-relative path such as `/api`), never a localhost address.

Vercel uses `npm run build:vercel`, which validates `API_BASE_URL`, generates
`public/config.json`, and then creates the production build. The generated file
is not committed to Git and is served with caching disabled. Changing the
variable requires a new Vercel deployment.

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

## Available scripts

| Command                           | Description                                  |
| --------------------------------- | -------------------------------------------- |
| `npm run dev`                     | Start the Vite development server            |
| `npm run build`                   | Type-check and create a production build     |
| `npm run build:vercel`            | Generate runtime config and build for Vercel |
| `npm run generate:runtime-config` | Generate config from `API_BASE_URL`          |
| `npm run preview`                 | Preview the production build locally         |
| `npm run lint`                    | Run ESLint across the codebase               |
| `npm run test`                    | Run the Vitest test suite once               |
| `npm run test:watch`              | Run Vitest in watch mode                     |
| `npm run test:coverage`           | Generate a frontend test coverage report     |
| `npm run test:e2e`                | Run Playwright end-to-end tests              |

## Screenshots

### Project dashboard

![Project dashboard in English dark mode](docs/screenshots/dark/dashboard.png)

### Kanban board

![Kanban delivery board in English dark mode](docs/screenshots/dark/kanban-board.png)

### Sprint planning

![Sprint management in English dark mode](docs/screenshots/dark/sprints.png)

### Project analytics

![Project analytics in English dark mode](docs/screenshots/dark/analytics.png)

## Current status

This is an actively developed portfolio project. The frontend and API are kept
in separate repositories to make their responsibilities and review scope clear.
The frontend is available as a
[hosted demo](https://project-management-psi-wheat.vercel.app/) and can also be
run locally with its companion API.

## Author

**Hamed Akbarzadeh**

- [GitHub](https://github.com/HmdAK19)
- [LinkedIn](https://www.linkedin.com/in/hmd-akbarzadeh/)

## License

This project is currently shared as a portfolio project. No open-source license
has been selected yet.
