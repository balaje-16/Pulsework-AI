import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { fetchCurrentUser, logoutUser } from "@/lib/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const refreshUser = useCallback(async () => {
    setLoading(true);
    try {
      setUser(await fetchCurrentUser());
      setError("");
    } catch (requestError) {
      if (requestError.response?.status === 401) {
        setUser(null);
        setError("");
      } else {
        setError(
          requestError.response?.data?.message ||
            "Unable to verify your session. Check your connection and try again."
        );
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const signOut = async () => {
    await logoutUser();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, setUser, loading, error, refreshUser, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider.");
  }
  return context;
}
