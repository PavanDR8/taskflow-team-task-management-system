# TaskFlow – Team Task Management System

> Plan. Assign. Track. Complete.

TaskFlow is a web application where a team manager can create and assign tasks, set deadlines and priorities, and where team members can track and update their work.

This project is being built for the InnovateHive Pre-Internship Assessment (20–23 December 2026).

**Status:** Day 1 – Planning and database design completed. Development is in progress.

**GitHub:** https://github.com/PavanDR8/taskflow-team-task-management-system

## Planned Features

### Mandatory
- User registration and login
- Create, edit and delete tasks
- Assign tasks to team members
- Task deadlines and priorities (Low, Medium, High)
- Task status (Pending, In Progress, Completed)
- Dashboard showing task progress
- Database integration (data saved permanently)

### Bonus
- Kanban board
- Overdue task indicators

### User roles
- **Admin / Manager:** creates, assigns, edits and deletes tasks, and views team progress.
- **Team Member:** views assigned tasks and updates their status.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js |
| Backend | Node.js, Express.js |
| Database | PostgreSQL with Prisma ORM |
| Authentication | JWT, bcrypt |
| Hosting (planned) | Vercel (frontend), Render (backend) |
| Version control | Git and GitHub |

## Planned Project Structure

```
taskflow-team-task-management-system/
├── client/    React frontend (to be built)
├── server/    Express API and Prisma database
├── docs/
└── README.md
```

## Database Design

**users:** id, full_name, email, password_hash, role, created_at, updated_at

**tasks:** id, title, description, assigned_to, created_by, due_date, priority, status, created_at, updated_at

`tasks.assigned_to` and `tasks.created_by` are foreign keys that point to `users.id`. The full schema is in `server/prisma/schema.prisma`.

## Development Plan

| Day | Date | Focus |
|---|---|---|
| 1 | 20 Dec | Planning, database design, GitHub setup |
| 2 | 21 Dec | Backend setup, PostgreSQL, registration and login |
| 3 | 22 Dec | Task CRUD, assignment, dashboard, Kanban, overdue indicators |
| 4 | 23 Dec | Testing, bug fixes, documentation, deployment |

**Status:** Day 2 – Backend, PostgreSQL connection, registration and login completed. Task management is next.
## Local Setup

**Requirements:** Node.js 18+, PostgreSQL, Git.

1. Create a PostgreSQL database named `taskflow`.
2. Backend:
   ```bash
   cd server
   copy .env.example .env      # then fill DATABASE_URL, JWT_SECRET, ADMIN_REGISTRATION_CODE
   npm install
   npx prisma migrate deploy
   npm run dev                 # http://localhost:5000/api/health
   ```
3. Frontend:
   ```bash
   cd client
   copy .env.example .env
   npm install
   npm run dev                 # http://localhost:5173
   ```

## Implemented So Far

- User registration and login (bcrypt password hashing, JWT)
- Protected frontend routes and a protected API route (`/api/auth/me`)
- PostgreSQL connection through Prisma, with a migration for the `users` and `tasks` tables
- Admin sign-up protected by a manager registration code

API documentation and the live demo link will be added as the project progresses.