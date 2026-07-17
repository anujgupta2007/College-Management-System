"use client"; 

interface AuthContextType {
  user: string | null;
  role: string | null;
  isLoggedIn: boolean;
  authLoading: boolean;
  login: (email: string, role: string) => void;
  logout: () => Promise<void>;
}

import React, { createContext, useState, useEffect } from "react";
export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<string | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const authStorageStr = localStorage.getItem("auth-storage");
    if (authStorageStr) {
      try {
        const parsed = JSON.parse(authStorageStr);
        if (parsed?.state?.isLoggedIn) {
          setUser(parsed.state.user);
          setRole(parsed.state.role);
          setIsLoggedIn(true);
        }
      } catch (e) {}
    }
    setAuthLoading(false);
  }, []);

  const login = (email: string, userRole: string) => {
    setUser(email);
    setRole(userRole);
    setIsLoggedIn(true);
    localStorage.setItem("auth-storage", JSON.stringify({
      state: { isLoggedIn: true, user: email, role: userRole }
    }));
  };
  const logout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch (e) {
      console.error("Logout API failed", e);
    }
    setUser(null);
    setRole(null);
    setIsLoggedIn(false);
    localStorage.removeItem("auth-storage");
    localStorage.clear();
  };

  return (
    <AuthContext.Provider value={{ user, role, isLoggedIn, authLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = React.useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
