# Boards Feature - Project Management System

## Overview

This feature implements a complete Kanban board system with drag-and-drop functionality for managing boards, columns, and tasks. The implementation follows modern React best practices with feature-based architecture.

## Features

### Core Features
- **Board Management**: Create, edit, delete, and favorite boards
- **Column Management**: Create, edit, delete columns with custom colors
- **Task Management**: Full CRUD operations for tasks
- **Drag & Drop**: 
  - Drag tasks within a column
  - Drag tasks between columns
  - Drag columns to reorder them
- **Priority System**: Low, Medium, High, Urgent priorities with visual indicators
- **Labels**: Custom labels for task categorization
- **Responsive Design**: Works seamlessly on desktop and mobile

### Technical Implementation

#### Architecture
```
features/boards/
├── components/           # UI Components
│   ├── ui/               # Reusable UI primitives
│   ├── TaskCard.tsx      # Draggable task card
│   ├── BoardColumn.tsx   # Droppable column
│   ├── BoardCanvas.tsx   # Main board with DnD context
│   ├── TaskDialog.tsx    # Create/Edit task modal
│   └── ColumnDialog.tsx  # Create/Edit column modal
├── hooks/                # Custom React hooks
│   ├── useBoard.ts       # Board CRUD operations
│   ├── useColumn.ts      # Column CRUD operations
│   └── useTask.ts        # Task CRUD & move operations
├── pages/                # Page components
│   ├── BoardDetailPage.tsx
│   └── BoardListPage.tsx
├── services/            # API services
│   ├── boardService.ts
│   ├── columnService.ts
│   └── taskService.ts
├── types/                # TypeScript types
│   └── index.ts
└── locales/              # i18n translations
    ├── en.json
    └── fa.json
```

#### Key Technologies
- **@hello-pangea/dnd**: Modern drag-and-drop library (React 18+ compatible)
- **React Query**: Server state management with optimistic updates
- **Axios**: HTTP client for API communication
- **MUI (Material UI)**: Component library
- **TypeScript**: Type safety throughout
- **React Router**: Client-side routing

#### Design Patterns
1. **Feature-based Architecture**: All related code is self-contained
2. **Separation of Concerns**: UI and logic are separated
3. **Custom Hooks**: Business logic encapsulated in reusable hooks
4. **Optimistic Updates**: Instant UI feedback with rollback on error
5. **Component Composition**: Small, reusable components

## Usage

### Routes
- `/projects/:projectId/boards` - Board list page
- `/projects/:projectId/boards/:boardId` - Board detail page

### API Integration

The feature expects the following API endpoints:

#### Boards
- `GET /projects/:projectId/boards` - List all boards
- `GET /boards/:boardId` - Get board with columns and tasks
- `POST /projects/:projectId/boards` - Create board
- `PATCH /boards/:boardId` - Update board
- `DELETE /boards/:boardId` - Delete board
- `POST /boards/:boardId/favorite` - Toggle favorite

#### Columns
- `GET /projects/:projectId/boards/:boardId/columns` - List columns
- `POST /projects/:projectId/boards/:boardId/columns` - Create column
- `PATCH /projects/:projectId/boards/:boardId/columns/:columnId` - Update column
- `DELETE /projects/:projectId/boards/:boardId/columns/:columnId` - Delete column

#### Tasks
- `GET /projects/:projectId/boards/:boardId/columns/:columnId/tasks` - List tasks
- `POST /projects/:projectId/boards/:boardId/columns/:columnId/tasks` - Create task
- `PATCH /projects/:projectId/boards/:boardId/columns/:columnId/tasks/:taskId` - Update task
- `DELETE /projects/:projectId/boards/:boardId/columns/:columnId/tasks/:taskId` - Delete task

## Customization

### Theming
The component respects the app's light/dark theme automatically through MUI's theming system.

### Styling
All styling uses MUI's `sx` prop for consistent theming support.

### Localization
Translations are available in English and Persian (Farsi).

## Performance

- **Virtual Scrolling**: Ready for integration with react-virtuoso for large boards
- **Optimistic Updates**: Immediate UI feedback during drag operations
- **Query Caching**: React Query handles caching and deduplication

## Future Enhancements

- Task assignment to team members
- Due date management
- Task comments and attachments
- Board templates
- Activity log
- Filter and search
- Keyboard shortcuts
