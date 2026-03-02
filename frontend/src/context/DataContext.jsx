import { createContext, useContext, useState } from "react";

const DataContext = createContext();

export const DataProvider = ({ children }) => {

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

  const [roles, setRoles] = useState([
    {
      id: "r1",
      name: "ADMIN",
      status: 1, // 0: Inactive, 1: Active, 2: Suspended (Assumption)
      permissions: permissions.map(p => p.id)
    }
  ]);

  const [staff, setStaff] = useState([]);

  return (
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

export const useData = () => useContext(DataContext);