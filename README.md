# TaskFlow – Team Task Management System

> Plan. Assign. Track. Complete.

TaskFlow is a full-stack team task management application designed to help teams create, assign, organize, and track tasks efficiently.

The application provides role-based access for Admins and Team Members, task management, deadlines, priorities, dashboard statistics, and a Kanban board.

Built as part of the **InnovateHive Pre-Internship Assessment (20–23 December 2026)**.

**Project Status: Completed**

---

## 1. Project Information

| Detail | Information |
|---|---|
| Project Name | TaskFlow – Team Task Management System |
| Website Title | TaskFlow \| Team Task Management |
| GitHub Repository | https://github.com/PavanDR8/taskflow-team-task-management-system |
| Frontend | https://taskflow-team-task-management-syste.vercel.app |
| Backend | https://taskflow-api-v5bj.onrender.com |
| Backend Health Check | https://taskflow-api-v5bj.onrender.com/api/health |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |
| Database Hosting | Neon PostgreSQL |

---

## 2. Project Objectives

The main objective of TaskFlow is to simplify team task management.

The application allows users to:

- Register and log in securely.
- Create and manage tasks.
- Assign tasks to team members.
- Set deadlines and priorities.
- Track task progress.
- View dashboard statistics.
- Manage tasks through a Kanban board.
- Control access using Admin and Member roles.

---

## 3. Main Features

### Authentication and User Management

- User registration and login.
- JWT-based authentication.
- Password hashing using bcrypt.
- Protected frontend and backend routes.
- Role-based access control.
- User profile and team member information.
- Admin registration protected by a registration code.

### Task Management

- Create new tasks.
- Edit existing tasks.
- Delete tasks.
- Assign tasks to team members.
- Set task descriptions and deadlines.
- Set Low, Medium, and High priorities.
- Update task status.

### Task Status

Tasks have three main statuses:

- Pending
- In Progress
- Completed

### Dashboard

The dashboard displays task-related information such as:

- Total tasks.
- Pending tasks.
- In-progress tasks.
- Completed tasks.
- Overdue tasks.
- Completion statistics.
- Recent tasks.
- Team statistics for Admin users.

### Kanban Board

- Displays tasks in status-based columns.
- Supports drag-and-drop task status updates.
- Saves status changes through the backend.
- Provides an alternative status update control.

### Overdue Task Detection

Tasks are considered overdue when their deadline has passed and their status is not Completed.

Overdue information is calculated by the application rather than stored as a separate task status.

### Role-Based Permissions

**Admin / Team Manager**

- View team information.
- Create tasks.
- Edit tasks.
- Delete tasks.
- Assign tasks.
- View team-wide task statistics.
- Manage task statuses.

**Team Member**

- View assigned tasks.
- Update the status of their own tasks.
- Access their personal dashboard.
- Use the Kanban board for their tasks.

Backend authorization checks prevent members from modifying tasks belonging to other users.

---

## 4. Development Journey – Day 1 to Day 4

The project was developed in stages, with each development day focusing on a different part of the application.

### Day 1 – Project Setup and Authentication

**Main work:**

- Set up the project structure.
- Initialize frontend and backend applications.
- Configure Node.js and Express.
- Configure PostgreSQL and Prisma.
- Implement user registration and login.
- Add JWT authentication.
- Add bcrypt password hashing.
- Configure environment variables.
- Set up Git and GitHub.

**Result:** Initial application structure, database integration, and authentication functionality were implemented.

### Day 2 – Task Management and Backend APIs

**Main work:**

- Implement task-related APIs.
- Add task creation and retrieval.
- Implement task update and deletion.
- Add task assignment.
- Add task priorities and deadlines.
- Implement task status management.
- Connect backend operations with PostgreSQL through Prisma.

**Result:** Core task management functionality and backend APIs were implemented.

### Day 3 – Frontend Integration and Task Workflow

**Main work:**

- Develop React application pages and components.
- Connect frontend with backend APIs.
- Implement dashboard and task views.
- Add protected routes.
- Implement role-based frontend access.
- Add Kanban board functionality.
- Implement overdue task indicators.
- Improve the task management workflow.

**Result:** Frontend and backend functionality were integrated into the application.

### Day 4 – Deployment, Configuration and Final Improvements

**Main work:**

- Configure production environment variables.
- Deploy frontend using Vercel.
- Deploy backend using Render.
- Configure Neon PostgreSQL for production data.
- Configure frontend-backend communication.
- Configure CORS.
- Fix backend port binding and deployment startup issues.
- Complete deployment configuration.
- Update project documentation.
- Perform final testing and production verification.

**Result:** Frontend and backend were deployed, the production database was configured using Neon PostgreSQL, and final production verification was completed.

---

## 5. Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React 18 | Building reusable user interface components |
| JavaScript ES6+ | Application logic |
| HTML5 | Application structure |
| CSS3 | Styling |
| Vite | Development server and production build |
| React Router DOM | Page navigation |
| Axios | HTTP requests to backend APIs |
| Context API | Shared application state |
| @hello-pangea/dnd | Drag-and-drop functionality |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| REST API | Communication between frontend and backend |
| Prisma ORM | Database operations |
| Zod | Input validation |
| JWT | Authentication |
| bcrypt | Password hashing |
| CORS | Cross-origin request configuration |
| Helmet | HTTP security headers |
| Morgan | HTTP request logging |
| express-rate-limit | Request rate limiting |

### Database

**PostgreSQL with Neon**

PostgreSQL stores application data such as users and tasks.

Neon provides the hosted PostgreSQL database used by the deployed backend.

**Why Prisma ORM?**

Prisma is used to communicate with PostgreSQL through JavaScript.

It helps with:

- Database queries.
- Creating and updating records.
- Managing relationships.
- Database schema management.
- Database migrations.

### Development and Deployment Tools

| Tool | Purpose |
|---|---|
| Git | Version control |
| GitHub | Source code hosting |
| Vercel | Frontend deployment |
| Render | Backend deployment |
| Neon | Cloud PostgreSQL database |
| VS Code | Code editor |
| Postman | API testing |

---

## 6. Application Architecture

TaskFlow follows a frontend-backend-database architecture.

```text
              USER
                |
                v
       REACT FRONTEND
          (Vercel)
                |
                | HTTP / REST API
                v
       NODE.JS + EXPRESS
           (Render)
                |
                v
           PRISMA ORM
                |
                v
        POSTGRESQL DATABASE
             (Neon)
```

### Request Flow

1. The user interacts with the React frontend.
2. React sends an API request using Axios.
3. Express receives and processes the request.
4. Authentication and authorization middleware verify access.
5. Prisma performs the required database operation.
6. PostgreSQL stores or returns the requested data.
7. The backend sends a JSON response.
8. React updates the user interface.

### Why Separate Hosting?

The frontend, backend, and database are deployed independently.

- Vercel hosts the React frontend.
- Render runs the Node.js and Express backend.
- Neon provides the PostgreSQL database.

This separation makes deployment, maintenance, and independent updates easier.

---

## 7. Project Structure

The project is organized into separate frontend and backend applications.

```text
taskflow-team-task-management-system/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── .env.example
│
├── server/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── migrations/
│   │
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── validators/
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── package.json
│   └── .env.example
│
├── .gitignore
├── package.json
└── README.md
```

---

## 8. Database Design

The application uses PostgreSQL to store structured data.

### Users

The Users table stores information such as:

- User ID
- Full name
- Email
- Password hash
- Role
- Created and updated timestamps

### Tasks

The Tasks table stores information such as:

- Task ID
- Title
- Description
- Assigned user
- Created by user
- Due date
- Priority
- Status
- Created and updated timestamps

### Relationships

- A user can be assigned multiple tasks.
- An Admin can create and assign tasks.
- Each task has an assigned user where applicable.
- Task ownership is checked by the backend.
- User and task records are connected through database relationships.

### Prisma ORM

Prisma defines the database models and handles database operations.

The Prisma schema is maintained in:

`server/prisma/schema.prisma`

Database migrations are used to manage database structure changes.

---

## 9. API Overview

The backend provides REST APIs for authentication, users, tasks, and dashboard information.

**Production API Base URL:**

https://taskflow-api-v5bj.onrender.com/api

### Health Check

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | Check API and database health |

### Authentication APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/auth/register` | Register a user |
| POST | `/auth/login` | Log in |
| GET | `/auth/me` | Get current authenticated user |

### User APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/users` | Get team users (Admin only) |
| GET | `/users/:id` | Get user information (Admin or own profile) |

### Task APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/tasks` | Get accessible tasks |
| GET | `/tasks/:id` | Get a task |
| POST | `/tasks` | Create a task (Admin only) |
| PUT | `/tasks/:id` | Update a task (Admin only) |
| PATCH | `/tasks/:id/status` | Update task status |
| DELETE | `/tasks/:id` | Delete a task (Admin only) |

### Dashboard API

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/dashboard/stats` | Get dashboard statistics |

Protected APIs use JWT authentication.

The backend checks user roles and task ownership before allowing restricted operations.

---

## 10. Security Implementation

The application includes the following security practices:

- Password hashing using bcrypt.
- JWT-based authentication.
- Protected backend routes.
- Role-based authorization.
- Task ownership checks.
- Input validation using Zod.
- Environment variables for sensitive configuration.
- CORS configuration.
- Helmet security headers.
- Rate limiting for authentication requests.
- Centralized production error handling.

Passwords are not stored as plain text.

Database credentials and JWT secrets should never be committed to GitHub.

---

## 11. Installation and Local Setup

### Prerequisites

- Node.js 18 or newer.
- npm.
- PostgreSQL database or hosted Neon database.
- Git.
- Code editor such as VS Code.

### Step 1 – Clone Repository

```bash
git clone https://github.com/PavanDR8/taskflow-team-task-management-system.git

cd taskflow-team-task-management-system
```

### Step 2 – Backend Setup

```bash
cd server

npm install
```

Create a local `.env` file using `.env.example`.

Configure the required environment variables:

```env
PORT=5000
NODE_ENV=development
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_random_secret
CLIENT_URL=http://localhost:5173
JWT_EXPIRES_IN=7d
ADMIN_REGISTRATION_CODE=your_admin_registration_code
```

Run database migrations:

```bash
npx prisma migrate deploy
```

Start the backend:

```bash
npm run dev
```

Backend local URL:

http://localhost:5000

Health check:

http://localhost:5000/api/health

### Step 3 – Frontend Setup

Open another terminal:

```bash
cd client

npm install
```

Create a local `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend local URL:

http://localhost:5173

---

## 12. Environment Variables

### Backend – server/.env

| Variable | Description |
|---|---|
| PORT | Backend server port |
| NODE_ENV | Application environment |
| DATABASE_URL | PostgreSQL connection string |
| JWT_SECRET | Secret used for JWT authentication |
| CLIENT_URL | Allowed frontend origin or origins |
| JWT_EXPIRES_IN | JWT token validity duration |
| ADMIN_REGISTRATION_CODE | Registration code required for Admin self-registration |

### Frontend – client/.env

| Variable | Description |
|---|---|
| VITE_API_URL | Backend API base URL |

Never upload actual `.env` files or secrets to GitHub.

---

## 13. Deployment

### Frontend – Vercel

The React application is deployed using Vercel.

- Repository: GitHub
- Root Directory: `client`
- Framework: Vite
- Build Command: `npm run build`
- Output Directory: `dist`
- Environment Variable: `VITE_API_URL`

### Backend – Render

The Node.js and Express API is deployed using Render.

- Repository: GitHub
- Root Directory: `server`
- Build Command: `npm install && npx prisma migrate deploy`
- Start Command: `npm start`
- Health Check Path: `/api/health`

Render environment variables include the database connection string, JWT secret, client URL, and production configuration.

### Database – Neon

Neon provides the hosted PostgreSQL database.

The Render backend connects to Neon using the `DATABASE_URL` environment variable.

Prisma handles database queries and migrations.

---

## 14. Testing and Verification

The application was tested across important functional areas.

Verification areas include:

- User registration and login.
- Password hashing.
- Protected routes.
- Admin and Member permissions.
- Task creation and editing.
- Task assignment.
- Task deletion.
- Task status updates.
- Kanban drag-and-drop.
- Overdue task detection.
- Dashboard statistics.
- Frontend and backend connectivity.
- Database persistence.
- Responsive user interface.
- Production health check.

**Final Verification Status:** Final production QA completed. The frontend, backend, database connection, authentication, role-based permissions, and core task management workflows were verified.

The backend health endpoint is available at:

https://taskflow-api-v5bj.onrender.com/api/health

---

## 15. Future Improvements

Possible future improvements include:

- Password reset functionality.
- Additional profile management features.
- Task pagination.
- Notifications and reminders.
- More detailed task activity history.
- Advanced team analytics.
- Improved production monitoring.

---

## 16. Learning Outcomes

Through this project, I gained practical experience in:

- Building a full-stack web application.
- Developing React components.
- Managing application state.
- Creating REST APIs using Node.js and Express.
- Working with PostgreSQL.
- Using Prisma ORM.
- Implementing JWT authentication.
- Password hashing using bcrypt.
- Implementing role-based authorization.
- Deploying frontend and backend applications.
- Managing source code using Git and GitHub.
- Debugging deployment and configuration issues.

---

## 17. Project Links

**GitHub Repository:**  
https://github.com/PavanDR8/taskflow-team-task-management-system

**Live Application:**  
https://taskflow-team-task-management-syste.vercel.app

**Backend API:**  
https://taskflow-api-v5bj.onrender.com

**Backend Health Check:**  
https://taskflow-api-v5bj.onrender.com/api/health

---

## 18. License

This project was developed for educational purposes as part of the InnovateHive Pre-Internship Assessment.

