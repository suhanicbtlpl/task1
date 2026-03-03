import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export const Staff = () => {
  const navigate = useNavigate();

  const [staffList] = useState(() => {
    try {
      const data = localStorage.getItem("staffList");
      const parsed = JSON.parse(data);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  return (
    <div>
      <h1>Staff</h1>

      <button onClick={() => navigate("create")}>
        Create Staff
      </button>

      <hr />

      {staffList.length === 0 && <p>No staff added yet</p>}

      {Array.isArray(staffList) &&
        staffList.map((item) => (
          <div key={item.id}>
            {item.name} - {item.email} - {item.role}

            <button
              onClick={() => navigate(`update/${item.id}`)}
              style={{ marginLeft: "10px" }}
            >
              Edit
            </button>
          </div>
        ))}
    </div>
  );
};