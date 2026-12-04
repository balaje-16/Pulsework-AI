# Pulsework AI

Pulsework is organized as a separate React frontend and Express/MongoDB backend.

## Requirements

- Node.js 20 or newer
- MongoDB running locally, or a MongoDB connection URI

## Backend

```powershell
cd backend
npm install
Copy-Item .env.example .env
npm run dev
```

The backend reads `backend/.env` whether you start it from the repository root or the `backend` folder. Without `MONGODB_URI`, it connects to `mongodb://127.0.0.1:27017/pulsework`. Set `MONGODB_URI` in `backend/.env` to use another MongoDB connection string. Set a private `JWT_SECRET` in `backend/.env`; production deployments must set one. The API listens on port `5000` by default.

Passwords are hashed with bcrypt before they are stored. Login sessions use a signed JWT in an httpOnly, same-site cookie; the browser does not store or expose the token to JavaScript. Public registration always creates a `user`. To bootstrap an administrator, set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `backend/.env`; the backend creates the admin account with a bcrypt-hashed password when it starts. If that email already belongs to a regular user, the backend will not promote it automatically; verify the account and update its role through a trusted database operation. Admins can manage roles at `/admin`; a user cannot change their own role. Task access is scoped to the signed-in user, while admins can manage all tasks.

To enable AI task drafting, create a Gemini API key in Google AI Studio and set `GEMINI_API_KEY` in `backend/.env`. Optionally set `GEMINI_MODEL` (defaults to the stable `gemini-3.8-flash`). The key stays on the backend. On the create-task page, enter a short description and choose **Generate draft**; review the suggested fields before saving. AI drafting is limited to five requests per minute per client IP. The backend sanitizes and validates generated fields before returning them. Without a configured key, the AI endpoint responds with a setup message and normal task creation still works.

## Frontend

In another terminal:

```powershell
cd frontend
npm install
npm run dev
```

The Vite development server proxies `/api` requests to the backend. To use a separately hosted API, set `VITE_API_URL` in `frontend/.env` to its base URL (for example, `https://api.example.com/api`).

## API

- `GET /api/health` — API and database readiness
- `POST /api/auth/register` — create an account
- `POST /api/auth/login` — authenticate and set the httpOnly session cookie
- `GET /api/auth/me` — return the current session user
- `POST /api/auth/logout` — clear the session cookie
- `GET /api/tasks?limit=6` — latest tasks for the authenticated user (limit from 1 to 100)
- `POST /api/tasks` — create a task for the authenticated user
- `POST /api/ai/task-draft` — generate a task draft for an authenticated user
- `GET /api/admin/users` and `PATCH /api/admin/users/:id/role` — administrator-only account management

The frontend sends the session cookie automatically. Registration returns to the home page, and a successful login opens the dashboard.

Task fields: `title`, `description`, `assignedEmployee`, `priority`, `dueDate` (ISO date), and `status`.
