import { createContext, useContext, useState, useEffect } from "react";

// 1. Create a "Context" - think of this as a global storage box that any component can reach into.
const DataContext = createContext();

export const DataProvider = ({ children }) => {
  // list of permissions available in the system
  const [permissions] = useState([
    { id: "p1", name: "VIEW_STAFF" },
    { id: "p2", name: "CREATE_STAFF" },
    { id: "p3", name: "UPDATE_STAFF" },
    { id: "p4", name: "DELETE_STAFF" },
    { id: "p5", name: "VIEW_ROLE" },
    { id: "p6", name: "CREATE_ROLE" },
    { id: "p7", name: "UPDATE_ROLE" },
    { id: "p8", name: "DELETE_ROLE" }
  ]);

  // Load ROLES from LocalStorage (browser memory) so data stays after refresh.
  // If nothing is found, we start with a default ADMIN role.
  const [roles, setRoles] = useState(() => {
    const savedRoles = localStorage.getItem("roles");
    if (savedRoles) return JSON.parse(savedRoles);

    return [
      {
        id: "r1",
        name: "ADMIN",
        status: 1, // 1 means Active
        permissions: ["p1", "p2", "p3", "p4", "p5", "p6", "p7", "p8"] // All permissions
      }
    ];
  });

  // Load STAFF from LocalStorage. Start with empty list if none saved.
  const [staff, setStaff] = useState(() => {
    const savedStaff = localStorage.getItem("staff");
    return savedStaff ? JSON.parse(savedStaff) : [];
  });

  // This "useEffect" runs every time 'roles' change. It saves them to browser memory.
  useEffect(() => {
    localStorage.setItem("roles", JSON.stringify(roles));
  }, [roles]);

  // This saves 'staff' to browser memory whenever the staff list changes.
  useEffect(() => {
    localStorage.setItem("staff", JSON.stringify(staff));
  }, [staff]);

  return (
    // We provide 'permissions', 'roles', and 'staff' to the whole app.
    // We also provide 'setRoles' and 'setStaff' so components can update the data.
    <DataContext.Provider value={{
      permissions,
      roles,
      setRoles,
      staff,
      setStaff
    }}>
      {children}
    </DataContext.Provider>
  );
};

// "useData" is a custom hook. It's an easy way for any component to grab the data above.
export const useData = () => useContext(DataContext);