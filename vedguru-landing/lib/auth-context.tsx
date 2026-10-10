"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import {
  getMockSession,
  mockSignOut,
  type MockUser,
  type UserRole,
} from "./mock-auth";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
type AuthState = {
  user: MockUser | null;
  role: UserRole | null;
  loading: boolean;
  refreshProfile: () => void;
};

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------
const AuthContext = createContext<AuthState>({
  user: null,
  role: null,
  loading: true,
  refreshProfile: () => {},
});

// ---------------------------------------------------------------------------
// Provider
// ---------------------------------------------------------------------------
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser]     = useState<MockUser | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshProfile = useCallback(() => {
    const session = getMockSession();
    setUser(session);
  }, []);

  useEffect(() => {
    // Load session from localStorage on mount
    const session = getMockSession();
    setUser(session);
    setLoading(false);

    // Listen for storage changes across tabs
    const onStorage = (e: StorageEvent) => {
      if (e.key === "vedguru_mock_session") {
        setUser(e.newValue ? JSON.parse(e.newValue) : null);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        role: user?.role ?? null,
        loading,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------
export function useAuth() {
  return useContext(AuthContext);
}

// Re-export signOut so components can import from auth-context
export { mockSignOut as signOut };
