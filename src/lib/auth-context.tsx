"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { useToast } from "@/components/toast";

import {
  api,
  clearAccessToken,
  getErrorMessage,
  onSessionExpired,
} from "./api";
import type { User } from "./types";

type AuthStatus = "loading" | "authenticated" | "guest" | "error";

interface LoginInput {
  email: string;
  password: string;
}

interface RegisterInput extends LoginInput {
  name: string;
  interests: string[];
}

interface AuthContextValue {
  user: User | null;
  status: AuthStatus;
  error: string | null;
  login: (input: LoginInput) => Promise<void>;
  register: (input: RegisterInput) => Promise<void>;
  logout: () => Promise<void>;
  retry: () => Promise<void>;
  setUser: (user: User | null) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { toast } = useToast();
  const [user, setUserState] = useState<User | null>(null);
  const [status, setStatus] = useState<AuthStatus>("loading");
  const [error, setError] = useState<string | null>(null);

  const userRef = useRef<User | null>(null);
  const loggingOutRef = useRef(false);

  const setUser = useCallback((nextUser: User | null) => {
    userRef.current = nextUser;
    setUserState(nextUser);
  }, []);

  const applySession = useCallback(
    (payload: Awaited<ReturnType<typeof api.auth.refresh>>) => {
      if (payload) {
        setUser(payload.user);
        setStatus("authenticated");
      } else {
        setUser(null);
        setStatus("guest");
      }
    },
    [setUser],
  );

  useEffect(() => {
    let cancelled = false;

    api.auth
      .refresh()
      .then((payload) => {
        if (!cancelled) applySession(payload);
      })
      .catch((refreshError) => {
        if (cancelled) return;
        setError(getErrorMessage(refreshError));
        setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, [applySession]);

  useEffect(() => {
    return onSessionExpired(() => {
      if (!userRef.current || loggingOutRef.current) return;

      clearAccessToken();
      setUser(null);
      setStatus("guest");
      setError(null);
      toast({
        title: "Session ended",
        description: "Sign in again to keep writing.",
        tone: "error",
      });
    });
  }, [setUser, toast]);

  const login = useCallback(
    async (input: LoginInput) => {
      const payload = await api.auth.login(input);
      setUser(payload.user);
      setStatus("authenticated");
      setError(null);
    },
    [setUser],
  );

  const register = useCallback(
    async (input: RegisterInput) => {
      const payload = await api.auth.register(input);
      setUser(payload.user);
      setStatus("authenticated");
      setError(null);
    },
    [setUser],
  );

  const logout = useCallback(async () => {
    loggingOutRef.current = true;

    try {
      await api.auth.logout();
    } catch {
      // Local state still clears; the refresh cookie will expire server-side.
    } finally {
      setUser(null);
      setStatus("guest");
      setError(null);
      loggingOutRef.current = false;
    }
  }, [setUser]);

  const retry = useCallback(async () => {
    setStatus("loading");
    setError(null);

    try {
      applySession(await api.auth.refresh());
    } catch (refreshError) {
      setError(getErrorMessage(refreshError));
      setStatus("error");
    }
  }, [applySession]);

  const value = useMemo(
    () => ({
      user,
      status,
      error,
      login,
      register,
      logout,
      retry,
      setUser,
    }),
    [user, status, error, login, register, logout, retry, setUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}

export function useRequiredUser(): User {
  const { user } = useAuth();

  if (!user) {
    throw new Error(
      "useRequiredUser must be used inside the authenticated workspace",
    );
  }

  return user;
}
