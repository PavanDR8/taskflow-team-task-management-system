# TaskFlow – Team Task Management System

TaskFlow is a full-stack web application that helps teams create tasks, assign them to team members, set deadlines and priorities, and track progress from **Pending** to **Completed**.

| | |
|---|---|
| **Website title** | TaskFlow \| Team Task Management |
| **GitHub repository** | `https://github.com/<your-username>/taskflow-team-task-management-system` ← replace after you push |
| **Live application** | `https://<your-app>.vercel.app` ← replace after deployment |
| **Live API** | `https://<your-api>.onrender.com/api/health` ← replace after deployment |

> Built for the InnovateHive Pre-Internship Assessment. New to the project? Start with **[docs/STEP_BY_STEP_GUIDE.md](docs/STEP_BY_STEP_GUIDE.md)**.

---

## 1. Main features

| # | Feature | Where |
|---|---------|-------|
| 1 | User registration (name, email, password, role) with validation, duplicate-email check and bcrypt hashing | `/register` |
| 2 | Login with JWT, protected frontend + backend routes, clear error messages | `/login` |
| 3 | Create tasks (title, description, assignee, due date, priority) | All Tasks → *New task* |
| 4 | Edit tasks | All Tasks → edit icon |
| 5 | Delete tasks with a confirmation dialog | All Tasks → trash icon |
| 6 | Assign tasks to registered team members (name + email shown) | Task form |
| 7 | Deadlines in a readable format, overdue detection | Everywhere tasks appear |
| 8 | Priority levels Low / Medium / High with colour **and** shape indicators | Badges |
| 9 | Status: Pending / In Progress / Completed – members update their own tasks | My Tasks, Kanban |
| 10 | Dashboard: totals, status counts, overdue count, completion %, recent tasks, team statistics – all computed from real DB rows | `/dashboard` |

### Bonus features
- **Kanban board** with drag-and-drop (`@hello-pangea/dnd`). Every move is saved to PostgreSQL; failed saves are rolled back with an error message. A dropdown on each card is the keyboard/touch alternative.
- **Overdue indicators**: a task is overdue when `due date < now` **and** `status ≠ Completed`. It is **calculated on every request** – never stored. Shown as a red badge, red card edge, dashboard count and a warning banner on *My Tasks*.

### User roles
| Role | Can do |
|------|--------|
| **Admin / Team Manager** | Everything: view team, create / edit / delete / assign tasks, change any status, dashboard with team statistics |
| **Team Member** | See and update the status of **only their own** tasks, personal dashboard, Kanban for own tasks. The API returns **403** if they try to touch someone else's task |

Admin sign-up is protected by a secret **manager registration code** (`ADMIN_REGISTRATION_CODE`) so nobody can make themselves admin by editing a request.

---

## 2. Technology stack

- **Frontend:** React 18, JavaScript (ES6+), HTML5, CSS3, React Router DOM 6, Axios, Context API, Vite
- **Backend:** Node.js, Express 4, REST API, Zod (input validation), Helmet, CORS, express-rate-limit, Morgan
- **Database:** PostgreSQL + Prisma ORM (migrations included)
- **Security:** JWT, bcrypt (12 rounds), role-based access control, validation on every endpoint, no stack traces in production
- **Deployment:** Vercel (frontend), Render (backend + PostgreSQL)

---

## 3. Project structure

```
taskflow-team-task-management-system/
├── client/                         # React frontend (deploy to Vercel)
│   ├── public/favicon.svg
│   ├── src/
│   │   ├── components/             # Layout, Modal, TaskList, Badges, ProtectedRoute ...
│   │   ├── pages/                  # Login, Register, Dashboard, AllTasks, MyTasks,
│   │   │                           # KanbanBoard, TeamMembers, Profile, NotFound
│   │   ├── context/                # AuthContext, ToastContext
│   │   ├── hooks/                  # useAuth, useToast, useTasks, useDebounce
│   │   ├── services/               # Axios instance + API calls
│   │   ├── utils/                  # constants, date/error helpers
│   │   ├── App.jsx  main.jsx  index.css
│   ├── .env.example  vercel.json  vite.config.js  package.json
├── server/                         # Express API (deploy to Render)
│   ├── prisma/
│   │   ├── schema.prisma           # Database models
│   │   ├── migrations/             # SQL migration(s)
│   │   └── seed.js                 # Dummy test data
│   ├── src/
│   │   ├── config/                 # env.js, prisma.js
│   │   ├── controllers/            # HTTP layer (thin)
│   │   ├── services/               # Business logic + database queries
│   │   ├── routes/                 # URL -> controller mapping
│   │   ├── middleware/             # auth, validate, errorHandler
│   │   ├── validators/             # Zod schemas
│   │   ├── utils/                  # ApiError, jwt, response helpers
│   │   ├── app.js  server.js
│   ├── tests/                      # Automated API tests
│   ├── .env.example  package.json
├── docs/
│   ├── STEP_BY_STEP_GUIDE.md       # Learn-as-you-build guide + commit messages
│   ├── postman/TaskFlow.postman_collection.json
│   └── screenshots/                # Put your screenshots here
├── render.yaml                     # Optional Render blueprint
├── .gitignore
└── README.md
```

---

## 4. Installation and local development

### Prerequisites
- Node.js 18 or newer (`node -v`)
- PostgreSQL 14+ running locally (or a free hosted database) – note the user, password and port
- Git, VS Code, Postman

### Step 1 – Create the database
```bash
# Using psql (or pgAdmin)
psql -U postgres -c "CREATE DATABASE taskflow;"
```

### Step 2 – Backend
```bash
cd server
npm install                      # also runs "prisma generate"
cp .env.example .env             # Windows: copy .env.example .env
# open .env and set DATABASE_URL (your password) and JWT_SECRET
npx prisma migrate deploy        # creates the tables (use "npx prisma migrate dev" while developing)
npm run seed                     # optional: dummy data
npm run dev                      # API on http://localhost:5000
```
Check it: open <http://localhost:5000/api/health> → `API and database are healthy`.

### Step 3 – Frontend
```bash
cd client
npm install
cp .env.example .env             # VITE_API_URL=http://localhost:5000/api
npm run dev                      # App on http://localhost:5173
```

### Demo accounts (after `npm run seed`)
| Role | Email | Password |
|------|-------|----------|
| Admin | `admin@taskflow.test` | `Admin@123` |
| Member | `aarav@taskflow.test` | `Member@123` |
| Member | `priya@taskflow.test`, `rohan@taskflow.test`, `sneha@taskflow.test` | `Member@123` |

Manager registration code (local default from `.env.example`): `TASKFLOW-MANAGER-2026`.

---

## 5. Environment variables

**`server/.env`**

| Variable | Required | Description |
|----------|----------|-------------|
| `PORT` | no (5000) | API port; Render sets it automatically |
| `DATABASE_URL` | **yes** | PostgreSQL connection string |
| `JWT_SECRET` | **yes** | Random string, 32+ characters in production |
| `CLIENT_URL` | yes | Allowed frontend origin(s) for CORS, comma separated |
| `NODE_ENV` | yes | `development` or `production` |
| `JWT_EXPIRES_IN` | no (7d) | Token lifetime |
| `ADMIN_REGISTRATION_CODE` | no | Secret code for admin sign-up. Empty = admin sign-up disabled |

**`client/.env`**

| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | Backend base URL including `/api` |

Secrets are never committed – `.env` is git-ignored; only `.env.example` files are in the repo. The server refuses to start if `DATABASE_URL` or `JWT_SECRET` is missing.

---

## 6. Database design

```
users                                   tasks
-----                                   -----
id            SERIAL  PK                id           SERIAL PK
full_name     VARCHAR(100)              title        VARCHAR(150)
email         VARCHAR(255) UNIQUE       description  TEXT
password_hash TEXT                      assigned_to  INT  FK -> users.id  (ON DELETE SET NULL)
role          ENUM(ADMIN, MEMBER)       created_by   INT  FK -> users.id  (ON DELETE RESTRICT)
created_at    TIMESTAMPTZ (UTC)         due_date     TIMESTAMPTZ (UTC)
updated_at    TIMESTAMPTZ (UTC)         priority     ENUM(LOW, MEDIUM, HIGH)
                                        status       ENUM(PENDING, IN_PROGRESS, COMPLETED)
                                        created_at / updated_at  TIMESTAMPTZ (UTC)
```
Indexes on `tasks.assigned_to`, `tasks.status`, `tasks.due_date`. Migration: `server/prisma/migrations/20261220000000_init/migration.sql`.

**Timezones:** timestamps are stored in UTC. The date picker sends the *end of the chosen day in the user's local time* (converted to UTC); the UI converts back to the local timezone for display.

---

## 7. API documentation

Base URL: `http://localhost:5000/api`. Protected routes need `Authorization: Bearer <token>`.

Every response is JSON:
```json
{ "success": true,  "message": "Task created", "data": { "task": { } } }
{ "success": false, "message": "Title must be at least 3 characters", "errors": [{ "field": "title", "message": "..." }] }
```

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/health` | public | API + database check |
| POST | `/auth/register` | public | Body: `fullName, email, password, role?, adminCode?` → `201` user + token |
| POST | `/auth/login` | public | Body: `email, password` → user + token |
| GET | `/auth/me` | any user | Current user |
| GET | `/users?role=MEMBER` | admin | All users with task counts |
| GET | `/users/:id` | admin or self | One user |
| GET | `/tasks` | any user | Admin: all tasks. Member: own tasks. Filters: `status, priority, assignedTo (admin), overdue=true, search` |
| GET | `/tasks/:id` | admin or assignee | One task |
| POST | `/tasks` | admin | Body: `title, description?, assignedTo, dueDate (ISO), priority?` → `201` |
| PUT | `/tasks/:id` | admin | Same body as create |
| PATCH | `/tasks/:id/status` | admin or assignee | Body: `{ "status": "IN_PROGRESS" }` |
| DELETE | `/tasks/:id` | admin | Delete a task |
| GET | `/dashboard/stats` | any user | Admin: team stats + per-member stats. Member: personal stats |

**Status codes used:** 200, 201, 400 (validation), 401 (not logged in / expired token / bad credentials), 403 (wrong role or not your task), 404, 409 (duplicate email), 429 (too many login attempts), 503 (database down), 500.

Import `docs/postman/TaskFlow.postman_collection.json` into Postman. Run **Login (Admin)** first; it saves the JWT automatically.

---

## 8. Testing

### Automated backend tests
```bash
cd server
npm test
```
These start the real Express app and check registration, bcrypt hashing, duplicate email, login errors, expired tokens, role rules (member vs admin), task CRUD, assignment, filters, overdue calculation, status updates and dashboard numbers.

> **Note:** the automated tests replace PostgreSQL with a small in-memory stand-in so they run anywhere. They prove the application logic. You must still run the manual checklist below against your **real PostgreSQL** database (and again on the deployed site).

### Manual checklist (use the seeded dummy data)
- [ ] Register a member and a manager; try a duplicate email (expect error); try a wrong manager code
- [ ] In the database, confirm `password_hash` starts with `$2b$` (never plain text)
- [ ] Log in with a wrong password (clear error); log in correctly
- [ ] Visit `/tasks` as a member → redirected to dashboard; open the API URL without a token → 401
- [ ] Admin: create, edit, delete (confirm dialog appears), assign a task
- [ ] Priorities show different badges; deadlines are readable
- [ ] Member: only own tasks visible; status dropdown works; refresh page → status persists
- [ ] Dashboard numbers match the task list (total = pending + in progress + completed)
- [ ] Kanban: drag a card to another column, refresh → it stays; try as member
- [ ] Set a due date in the past on a non-completed task → Overdue badge; complete it → badge disappears
- [ ] Resize the browser to phone width → sidebar becomes a menu, tables become cards
- [ ] Stop the API → UI shows a friendly network error, not a blank page

---

## 9. Deployment

### A. Push to GitHub
```bash
git init
git add .
git commit -m "Initial project setup"
git branch -M main
git remote add origin https://github.com/<your-username>/taskflow-team-task-management-system.git
git push -u origin main
```

### B. Backend + database on Render
1. Render → **New → PostgreSQL**. Copy the **Internal Database URL** (use the *External* URL only for your own computer).
2. Render → **New → Web Service** → connect the GitHub repo.
   - **Root Directory:** `server`
   - **Build Command:** `npm install && npx prisma migrate deploy`
   - **Start Command:** `npm start`
   - **Health Check Path:** `/api/health`
3. Environment variables: `NODE_ENV=production`, `DATABASE_URL=<Render database URL>`, `JWT_SECRET=<long random string>`, `CLIENT_URL=<your Vercel URL – add after step C>`, `ADMIN_REGISTRATION_CODE=<your secret code>`, `NODE_VERSION=20`.
4. Deploy, then open `https://<your-api>.onrender.com/api/health`. (Alternatively use `render.yaml` as a Blueprint.)

Migrations run automatically during every deploy (`prisma migrate deploy`). Free Render services can sleep when idle, so the first request after a pause may be slow – open the health URL before a demo.

### C. Frontend on Vercel
1. Vercel → **Add New Project** → import the repo.
2. **Root Directory:** `client`  ·  **Framework:** Vite  ·  **Build Command:** `npm run build`  ·  **Output Directory:** `dist`
3. Environment variable: `VITE_API_URL=https://<your-api>.onrender.com/api`
4. Deploy. `client/vercel.json` makes deep links such as `/tasks` work after a refresh.
5. Go back to Render and set `CLIENT_URL` to your Vercel URL (no trailing slash), then redeploy the API so CORS allows it.

### D. Seed demo data in production (optional, for the demo)
In the Render service Shell: `ALLOW_SEED=true npm run seed`. Remove the demo users afterwards if the site stays public.

### Deployment troubleshooting
| Symptom | Likely cause |
|---------|--------------|
| Browser console: CORS error | `CLIENT_URL` on Render is missing or has a trailing slash / wrong URL |
| Frontend calls `localhost` | `VITE_API_URL` not set on Vercel – set it and **redeploy** (Vite reads it at build time) |
| `/tasks` gives 404 on refresh | `client/vercel.json` missing |
| API crashes at start | Check Render logs: missing `DATABASE_URL` / `JWT_SECRET` is reported clearly |
| `P1001` / "Database is unavailable" | Wrong database URL or database not ready |

---

## 10. Screenshots

Add your screenshots to `docs/screenshots/` and link them here:

```
![Login](docs/screenshots/login.png)
![Dashboard](docs/screenshots/dashboard.png)
![All tasks](docs/screenshots/all-tasks.png)
![Kanban](docs/screenshots/kanban.png)
![Mobile view](docs/screenshots/mobile.png)
```

---

## 11. Security summary
- Passwords hashed with bcrypt (12 rounds); hashes are never returned by the API
- JWT verified on every protected request; the user is re-loaded from the database each time
- Role checks on the server (not only hidden buttons) + ownership checks for members
- All input validated with Zod; Prisma uses parameterised queries (SQL-injection safe)
- Helmet security headers, CORS allow-list, request-size limit, login rate limiting
- Generic login error message (does not reveal whether an email exists)
- Production error responses hide technical details

## 12. Known limitations / ideas for later
- Kanban order inside one column is by due date (manual card ordering is not stored)
- No password reset or profile editing
- Tasks are not paginated (fine for team-size data)

## 13. License
For educational / assessment use.
