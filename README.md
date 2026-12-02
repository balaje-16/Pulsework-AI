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

The backend reads `backend/.env` whether you start it from the repository root or the `backend` folder. Without `MONGODB_URI`, it connects to `mongodb://127.0.0.1:27017/pulsework`. Set `MONGODB_URI` in `backend/.env` to use another MongoDB connection string. For stable login tokens across backend restarts, set a private `JWT_SECRET` in `backend/.env`; production deployments must set one. The API listens on port `5000` by default.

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
- `POST /api/auth/login` — authenticate and return a bearer token
- `GET /api/tasks?limit=6` — latest tasks for the authenticated user (limit from 1 to 100)
- `POST /api/tasks` — create a task for the authenticated user

Send the login token as `Authorization: Bearer <token>` when calling task endpoints. The frontend stores this token after login; registration returns to the home page, and a successful login opens the dashboard.

Task fields: `title`, `description`, `assignedEmployee`, `priority`, `dueDate` (ISO date), and `status`.
