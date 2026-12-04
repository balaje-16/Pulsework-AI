import LandingPage from "./pages/LandingPage";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import SystemStatusPage from "./pages/SystemStatusPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import CreateTaskPage from "./pages/CreateTaskPage";
import DashboardPage from "./pages/DashboardPage";
import AdminUsersPage from "./pages/AdminUsersPage";
import { AuthProvider, useAuth } from "./context/AuthContext";

function ProtectedRoute({ children, role }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to="/dashboard" replace />;
  return children;
}

function PlaceholderPage({ title }) {
  return (
    <main className="min-h-screen flex items-center justify-center bg-background text-foreground">
      <h1 className="text-2xl font-semibold">{title}</h1>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

function AppRoutes() {
  const { loading, error, refreshUser } = useAuth();
  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#090d16] text-slate-300">
        Verifying session...
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#090d16] px-6 text-center text-slate-300">
        <p role="alert">{error}</p>
        <button className="text-cyan-400 hover:text-cyan-300" onClick={refreshUser}>
          Retry
        </button>
      </main>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/system-status" element={<SystemStatusPage />} />
      <Route
        path="/create-task"
        element={
          <ProtectedRoute>
            <CreateTaskPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/tasks/:taskId/edit"
        element={
          <ProtectedRoute>
            <CreateTaskPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin"
        element={
          <ProtectedRoute role="admin">
            <AdminUsersPage />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<PlaceholderPage title="404 - Page Not Found" />} />
    </Routes>
  );
}

export default App;
