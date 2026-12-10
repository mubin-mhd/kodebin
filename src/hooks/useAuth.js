import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  loginRequest,
  refreshTokenRequest,
  registerRequest,
} from "@features/auth/api";
import {
  ApiError,
  setAccessToken,
  setUnauthorizedHandler,
} from "@lib/apiClient";
import { decodeJwt } from "@lib/jwt";

export const AuthContext = createContext(undefined);

const STORED_USER_KEY = "kodebin.auth.user";
const REFRESH_LEEWAY_MS = 60_000;
const MIN_REFRESH_DELAY_MS = 5_000;

function readStoredUser() {
  try {
    const raw = localStorage.getItem(STORED_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeStoredUser(user) {
  try {
    if (user) {
      localStorage.setItem(STORED_USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORED_USER_KEY);
    }
  } catch {
    // Storage may be unavailable (private mode, quota); auth still works in-memory.
  }
}

function toErrorResult(error) {
  if (error instanceof ApiError) {
    return { message: error.message };
  }

  return {
    message: error instanceof Error ? error.message : "Something went wrong",
  };
}

export function useProvideAuth() {
  const [user, setUser] = useState(() => readStoredUser());
  const [loading, setLoading] = useState(true);
  const refreshTimerRef = useRef(null);
  const userRef = useRef(user);
  const performSilentRefreshRef = useRef(null);

  userRef.current = user;

  const clearRefreshTimer = useCallback(() => {
    if (refreshTimerRef.current) {
      clearTimeout(refreshTimerRef.current);
      refreshTimerRef.current = null;
    }
  }, []);

  const scheduleRefresh = useCallback(
    (accessToken) => {
      clearRefreshTimer();

      const payload = decodeJwt(accessToken);
      const expiresAtMs =
        typeof payload?.exp === "number" ? payload.exp * 1000 : null;

      if (!expiresAtMs) {
        return;
      }

      const delay = Math.max(
        expiresAtMs - Date.now() - REFRESH_LEEWAY_MS,
        MIN_REFRESH_DELAY_MS,
      );

      refreshTimerRef.current = setTimeout(() => {
        performSilentRefreshRef.current?.();
      }, delay);
    },
    [clearRefreshTimer],
  );

  const signOutLocally = useCallback(() => {
    clearRefreshTimer();
    setAccessToken(null);
    writeStoredUser(null);
    setUser(null);
  }, [clearRefreshTimer]);

  const performSilentRefresh = useCallback(async () => {
    try {
      const { accessToken } = await refreshTokenRequest();
      setAccessToken(accessToken);
      scheduleRefresh(accessToken);
      return accessToken;
    } catch {
      signOutLocally();
      return null;
    }
  }, [scheduleRefresh, signOutLocally]);

  performSilentRefreshRef.current = performSilentRefresh;

  useEffect(() => {
    setUnauthorizedHandler(() => performSilentRefreshRef.current?.());

    let cancelled = false;

    const bootstrap = async () => {
      const token = await performSilentRefresh();

      if (cancelled) {
        return;
      }

      if (!token) {
        setUser(null);
      }

      setLoading(false);
    };

    bootstrap();

    return () => {
      cancelled = true;
      clearRefreshTimer();
      setUnauthorizedHandler(null);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const signIn = async (email, password) => {
    setLoading(true);

    try {
      const response = await loginRequest({ email, password });
      setAccessToken(response.accessToken);
      scheduleRefresh(response.accessToken);
      writeStoredUser(response.user);
      setUser(response.user);
      return { data: { user: response.user }, error: null };
    } catch (error) {
      return { data: null, error: toErrorResult(error) };
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (email, password, name) => {
    setLoading(true);

    try {
      const response = await registerRequest({
        email,
        password,
        name: name ?? undefined,
      });
      // Registration does not log the user in; a follow-up signIn call is required.
      return { data: { user: response.user, session: null }, error: null };
    } catch (error) {
      return { data: null, error: toErrorResult(error) };
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    signOutLocally();
    return { error: null };
  };

  const getCurrentUser = async () => {
    return { user: userRef.current, error: null };
  };

  return useMemo(
    () => ({
      getCurrentUser,
      loading,
      session: user,
      signIn,
      signOut,
      signUp,
      user,
    }),
    [loading, user],
  );
}

/**
 * @typedef {Object} AuthContextValue
 * @property {any} [user]
 * @property {(...args: any[]) => any} [login]
 * @property {() => void} [logout]
 */

/**
 * @returns {AuthContextValue}
 */
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
