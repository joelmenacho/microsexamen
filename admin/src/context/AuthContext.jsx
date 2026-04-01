import { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("qatua_admin_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem("qatua_admin_token") || "");

  const login = (payload) => {
    setUser(payload.user);
    setToken(payload.token);
    localStorage.setItem("qatua_admin_user", JSON.stringify(payload.user));
    localStorage.setItem("qatua_admin_token", payload.token);
  };

  const logout = () => {
    setUser(null);
    setToken("");
    localStorage.removeItem("qatua_admin_user");
    localStorage.removeItem("qatua_admin_token");
  };

  const value = useMemo(() => ({ user, token, login, logout }), [user, token]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
