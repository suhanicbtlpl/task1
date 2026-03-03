import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    // Fake logged-in admin user (frontend only)
    const [user, setUser] = useState({
        id: 1,
        name: "ADMIN",
        role: "ADMIN",
        permissions: [
            "VIEW_DASHBOARD",
            "VIEW_STAFF",
            "CREATE_STAFF",
            "UPDATE_STAFF",
            "DELETE_STAFF",
            "VIEW_TASK",
            "CREATE_TASK"
        ]
    });

    const login = (userData) => {
        setUser(userData);
    };

    const logout = () => {
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

// Custom hook (cleaner usage)
export const useAuth = () => {
    return useContext(AuthContext)
}