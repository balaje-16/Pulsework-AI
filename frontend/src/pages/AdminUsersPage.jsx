import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, RefreshCw, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fetchAdminUsers, updateUserRole } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

function AdminUsersPage() {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingUserId, setUpdatingUserId] = useState("");

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setUsers(await fetchAdminUsers());
    } catch (requestError) {
      setError(
        requestError.response?.data?.message || "Unable to load users."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const changeRole = async (targetUser, role) => {
    setError("");
    setUpdatingUserId(targetUser.id);
    try {
      const updatedUser = await updateUserRole(targetUser.id, role);
      setUsers((currentUsers) =>
        currentUsers.map((currentUser) =>
          currentUser.id === updatedUser.id ? updatedUser : currentUser
        )
      );
    } catch (requestError) {
      setError(
        requestError.response?.data?.message || "Unable to update this user's role."
      );
    } finally {
      setUpdatingUserId("");
    }
  };

  const handleLogout = async () => {
    try {
      await signOut();
      navigate("/login", { replace: true });
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to log out.");
    }
  };

  return (
    <main className="min-h-screen bg-[#090d16] px-5 py-10 text-white md:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              to="/dashboard"
              className="mb-5 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-400"
            >
              <ArrowLeft size={16} />
              Dashboard
            </Link>
            <div className="flex items-center gap-2 text-cyan-400">
              <ShieldCheck size={20} />
              <span className="text-sm font-medium">Administrator · {user?.fullName}</span>
            </div>
            <h1 className="mt-2 text-3xl font-bold">User management</h1>
            <p className="mt-2 text-slate-400">
              Review accounts and manage administrator access.
            </p>
          </div>
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={loadUsers}
              disabled={loading}
              className="border-white/10 text-slate-300"
            >
              <RefreshCw size={16} className={`mr-2 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </Button>
            <Button
              variant="outline"
              onClick={handleLogout}
              className="border-white/10 text-slate-300"
            >
              Log out
            </Button>
          </div>
        </div>

        {error && (
          <p className="mb-5 text-sm text-red-400" role="alert">
            {error}
          </p>
        )}

        <section className="overflow-hidden rounded-xl border border-white/10 bg-[#111827]">
          <div className="border-b border-white/10 px-6 py-5">
            <h2 className="font-semibold">Accounts</h2>
            <p className="mt-1 text-sm text-slate-400">
              Promote users to admin or remove administrator access.
            </p>
          </div>
          {loading ? (
            <p className="px-6 py-10 text-center text-slate-400">Loading users...</p>
          ) : users.length === 0 ? (
            <p className="px-6 py-10 text-center text-slate-400">No users found.</p>
          ) : (
            <ul className="divide-y divide-white/10">
              {users.map((account) => (
                <li
                  key={account.id}
                  className="flex flex-col justify-between gap-4 px-6 py-5 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="font-medium text-slate-200">{account.fullName}</p>
                    <p className="mt-1 text-sm text-slate-400">{account.email}</p>
                    <p className="mt-1 text-xs capitalize text-slate-500">
                      {account.role} · joined{" "}
                      {new Date(account.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <select
                    aria-label={`Role for ${account.email}`}
                    value={account.role}
                    disabled={account.id === user?.id || updatingUserId === account.id}
                    onChange={(event) => changeRole(account, event.target.value)}
                    className="h-10 rounded-md border border-slate-700 bg-[#0c1220] px-3 text-sm text-white disabled:opacity-50"
                  >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </select>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}

export default AdminUsersPage;
