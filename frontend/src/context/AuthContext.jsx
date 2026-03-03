import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // 1. Initial user state: Try to load from localStorage so they stay logged in.
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("logged_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Whenever the user state changes, save it to browser memory.
  useEffect(() => {
    if (user) {
      localStorage.setItem("logged_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("logged_user");
    }
  }, [user]);

  // Login function
  const login = (email, password, staffList) => {
    // Basic validation: find a staff member with matching email and password
    const foundUser = staffList.find(s => s.email === email && s.password === password);
    if (foundUser) {
      setUser(foundUser);
      return true;
    }
    // Hardcoded Admin for testing if staff list is empty or for initial entry
    if (email === "admin@test.com" && password === "admin123") {
      setUser({ id: "admin1", name: "Admin", roleId: "r1" });
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);