import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

export const StaffForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [staff, setStaff] = useState({
    name: "",
    email: "",
    role: "",
  });

  useEffect(() => {
    if (isEdit) {
      const data = localStorage.getItem("staffList");
      const staffList = data ? JSON.parse(data) : [];

      const existing = staffList.find(
        (item) => item.id === Number(id)
      );

      if (existing) {
        setStaff(existing);
      }
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStaff((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = localStorage.getItem("staffList");
    const existingList = data ? JSON.parse(data) : [];

    if (isEdit) {
      const updated = existingList.map((item) =>
        item.id === Number(id)
          ? { ...staff, id: Number(id) }
          : item
      );

      localStorage.setItem("staffList", JSON.stringify(updated));
    } else {
      const newStaff = {
        ...staff,
        id: Date.now(),
      };

      localStorage.setItem(
        "staffList",
        JSON.stringify(newStaff)
      );
    }

    navigate("/staff");
  };

  return (
    <div>
      <h2>{isEdit ? "Update Staff" : "Create Staff"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={staff.name}
          onChange={handleChange}
        />
        <br /><br />

        <input
          name="email"
          placeholder="Email"
          value={staff.email}
          onChange={handleChange}
        />
        <br /><br />

        <input
          name="role"
          placeholder="Role"
          value={staff.role}
          onChange={handleChange}
        />
        <br /><br />

        <button type="submit">
          {isEdit ? "Update" : "Create"}
        </button>
      </form>
    </div>
  );
};