// src/context/AuthContext.tsx
import React, { createContext, useState, useMemo, ReactNode } from "react";

export type UserRole = "admin" | "farmer" | null;

type AuthContextType = {
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
};

export const AuthContext = createContext<AuthContextType>({
  userRole: null,
  setUserRole: () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [userRole, setUserRole] = useState<UserRole>(null);

  const value = useMemo(() => ({ userRole, setUserRole }), [userRole]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};