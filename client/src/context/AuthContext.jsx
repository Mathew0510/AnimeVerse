import { createContext, useContext, useState } from "react";
import API from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const savedUser = localStorage.getItem("animeverseUser");

  const [user, setUser] = useState(savedUser ? JSON.parse(savedUser) : null);

  const register = async (formData) => {
    const res = await API.post("/auth/register", formData);

    localStorage.setItem("animeverseToken", res.data.token);
    localStorage.setItem("animeverseUser", JSON.stringify(res.data.user));

    setUser(res.data.user);
    return res.data;
  };

  const login = async (formData) => {
    const res = await API.post("/auth/login", formData);

    localStorage.setItem("animeverseToken", res.data.token);
    localStorage.setItem("animeverseUser", JSON.stringify(res.data.user));

    setUser(res.data.user);
    return res.data;
  };

  const logout = () => {
    localStorage.removeItem("animeverseToken");
    localStorage.removeItem("animeverseUser");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);