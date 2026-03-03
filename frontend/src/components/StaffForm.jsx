import { useState, useEffect } from "react";
import { useData } from "../context/DataContext";

// StaffForm handles adding new staff or editing existing ones.
const StaffForm = ({ editItem, onCancel }) => {
    // Grab the roles and staff list/updater from our global "storage box" (Context)
    const { roles, staff, setStaff } = useData();

    // Local state for the form inputs
    const [form, setForm] = useState({
        name: "",
        phoneNo: "",
        email: "",
        password: "",
        roleId: ""
    });

    useEffect(() => {
        if (editItem) {
            setForm({
                name: editItem.name,
                phoneNo: editItem.phoneNo || "",
                email: editItem.email,
                password: editItem.password || "",
                roleId: editItem.roleId
            });
        } else {
            // If no editItem, clear the form for a new staff entry
            setForm({ name: "", phoneNo: "", email: "", password: "", roleId: "" });
        }
    }, [editItem]);

    // This runs when the "Submit" button is clicked.
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name.trim() || !form.roleId) return; // Basic check

        if (editItem) {
            // UPDATE: Find the staff by ID and replace its data
            const updatedStaff = staff.map(s => s.id === editItem.id ? { ...form, id: editItem.id } : s);
            setStaff(updatedStaff);
        } else {
            // CREATE: Add a new staff member to the list with a unique ID
            const newStaff = { ...form, id: "s" + Date.now() };
            setStaff([...staff, newStaff]);
        }

        onCancel(); // Close the form after saving
    };

    return (
        <form onSubmit={handleSubmit} className="form">
            <h3>{editItem ? "Edit Staff" : "Add New Staff"}</h3>

            <div className="form-grid">
                <div className="form-group">
                    <label>Full Name</label>
                    <input
                        className="input-placeholder"
                        placeholder="Staff Name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Email Address</label>
                    <input
                        className="input-placeholder"
                        type="email"
                        placeholder="email@example.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Phone Number</label>
                    <input
                        className="input-placeholder"
                        placeholder="Phone Number"
                        value={form.phoneNo}
                        onChange={(e) => setForm({ ...form, phoneNo: e.target.value })}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Password</label>
                    <input
                        className="input-placeholder"
                        type="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                        required={!editItem} // Only required for new staff
                    />
                </div>

                <div className="form-group">
                    <label>Assign Role</label>
                    <select
                        className="input-placeholder"
                        value={form.roleId}
                        onChange={(e) => setForm({ ...form, roleId: e.target.value })}
                        required
                    >
                        <option value="">Select Role</option>
                        {roles.map(role => (
                            <option key={role.id} value={role.id}>{role.name}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="form-actions">
                <button type="submit">
                    {editItem ? "Update Staff" : "Add Staff"}
                </button>
                <button type="button" onClick={onCancel}>
                    Cancel
                </button>
            </div>

            <style>{`
        .form { background: #eee; padding: 15px; margin-bottom: 20px; }
        .form-grid { display: flex; flex-direction: column; gap: 10px; margin-bottom: 15px; }
        .form-group { display: flex; flex-direction: column; }
        .input-placeholder { padding: 5px; }
        .form-actions { display: flex; gap: 10px; margin-top: 10px; }
      `}</style>
        </form>
    );
};

export default StaffForm;
