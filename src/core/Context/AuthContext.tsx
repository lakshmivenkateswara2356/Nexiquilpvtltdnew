import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { logoutUser } from "../api/authapi";

interface AuthState {
  isAuthenticated: boolean;
  token: string | null;
  refreshToken: string | null;
  roles: string[];
}

interface AuthContextType extends AuthState {
  login: (data: {
    token: string;
    refreshToken: string;
    roles: string[];
  }) => Promise<void>;

  logout: () => Promise<void>;

  loading: boolean;
}

const AuthContext = createContext<
  AuthContextType | undefined
>(undefined);

export const AuthProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [loading, setLoading] =
    useState(true);

  const [authState, setAuthState] =
    useState<AuthState>({
      isAuthenticated: false,
      token: null,
      refreshToken: null,
      roles: [],
    });

  useEffect(() => {
    loadStoredAuth();
  }, []);

  const clearAuth = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("roles");
    localStorage.removeItem("userId");

    setAuthState({
      isAuthenticated: false,
      token: null,
      refreshToken: null,
      roles: [],
    });
  };

  const loadStoredAuth = () => {
    try {
      const token =
        localStorage.getItem("token");

      const refreshToken =
        localStorage.getItem(
          "refreshToken"
        );

      const rolesJson =
        localStorage.getItem("roles");

      const roles = rolesJson
        ? JSON.parse(rolesJson)
        : [];

      if (token && refreshToken) {
        setAuthState({
          isAuthenticated: true,
          token,
          refreshToken,
          roles,
        });
      }
    } catch (error) {
      console.error(
        "Auth Load Error:",
        error
      );

      clearAuth();
    } finally {
      setLoading(false);
    }
  };

  /**
   * Decode the JWT payload (base64url middle segment) and return the `sub` claim as userId.
   * Does NOT verify the signature — that is the server's job.
   */
  const extractUserIdFromToken = (token: string): string | null => {
    try {
      const payload = token.split(".")[1];
      const decoded = JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/")));
      return decoded.sub || null;
    } catch {
      return null;
    }
  };

  const login = async ({
    token,
    refreshToken,
    roles,
  }: {
    token: string;
    refreshToken: string;
    roles: string[];
  }) => {
    localStorage.setItem("token", token);
    localStorage.setItem("refreshToken", refreshToken);
    localStorage.setItem("roles", JSON.stringify(roles));

    const userId = extractUserIdFromToken(token);
    if (userId) {
      localStorage.setItem("userId", userId);
    }

    setAuthState({
      isAuthenticated: true,
      token,
      refreshToken,
      roles,
    });
  };

  const logout = async () => {
    try {
      await logoutUser();
    } catch (error) {
      console.error(
        "Logout API Error:",
        error
      );
    } finally {
      clearAuth();
    }
  };

  return (
    <AuthContext.Provider
      value={{
        ...authState,
        login,
        logout,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context =
    useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used within AuthProvider"
    );
  }

  return context;
};