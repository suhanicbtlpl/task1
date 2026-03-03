import { useState, useEffect } from "react";
import { useData } from "../context/DataContext";
import { useAuth } from "../context/AuthContext";
import { hasPermission } from "../utils/permissions";

// RoleForm handles creating and editing user roles.
const RoleForm = ({ editItem, onCancel }) => {
    // Grab permissions, roles, and updaters from our global Context
    const { permissions, roles, setRoles } = useData();
    const { user } = useAuth(); // Current logged-in user

    // Local state to keep track of what the user types in the form
    const [form, setForm] = useState({ name: "", status: 1, permissions: [] });

    // If 'editItem' exists, it means we are editing a role. 
    // Fill the form with existing data.
    useEffect(() => {
        if (editItem) {
            setForm({
                name: editItem.name,
                status: editItem.status,
                permissions: editItem.permissions
            });
        } else {
            // Otherwise, start with a fresh form
            setForm({ name: "", status: 1, permissions: [] });
        }
    }, [editItem]);

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();

        // --- SECURITY CHECK ---
        const canCreate = hasPermission(user, roles, "CREATE_ROLE", permissions);
        const canUpdate = hasPermission(user, roles, "UPDATE_ROLE", permissions);

        if (!editItem && !canCreate) {
            return alert("Security Alert: You don't have permission to create roles.");
        }
        if (editItem && !canUpdate) {
            return alert("Security Alert: You don't have permission to update roles.");
        }
        // ----------------------

        if (!form.name.trim()) return;

        if (editItem) {
            // UPDATE: Find the role in the list and replace it
            const updatedRoles = roles.map(r => r.id === editItem.id ? { ...form, id: editItem.id } : r);
            setRoles(updatedRoles);
        } else {
            // CREATE: Add a new role with a unique ID
            const newRole = { ...form, id: "r" + Date.now() };
            setRoles([...roles, newRole]);
        }

        onCancel(); // Hide the form after saving
    };

    // Helper to add/remove a permission ID from the list
    const togglePermission = (permId) => {
        const newPerms = form.permissions.includes(permId)
            ? form.permissions.filter(p => p !== permId) // Remove if already there
            : [...form.permissions, permId]; // Add if not there
        setForm({ ...form, permissions: newPerms });
    };

    return (
        <form onSubmit={handleSubmit} className="form">
            <h3>{editItem ? "Edit Role" : "Create New Role"}</h3>

            <div className="form-group-row">
                <input
                    className="input-placeholder"
                    placeholder="Role Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                />

                <select
                    className="input-placeholder"
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: Number(e.target.value) })}
                >
                    <option value={1}>Active</option>
                    <option value={0}>Inactive</option>
                    <option value={2}>Suspended</option>
                </select>
            </div>

            <div className="permissions-section">
                <label>Assign Permissions:</label>
                <div className="permissions-grid">
                    {permissions.map(perm => (
                        <label key={perm.id} className="checkbox-label">
                            <input
                                type="checkbox"
                                checked={form.permissions.includes(perm.id)}
                                onChange={() => togglePermission(perm.id)}
                            />
                            {perm.name.replace("_", " ")}
                        </label>
                    ))}
                </div>
            </div>

            <div className="form-actions">
                <button type="submit">
                    {editItem ? "Update Role" : "Create Role"}
                </button>
                <button type="button" onClick={onCancel}>
                    Cancel
                </button>
            </div>

            <style>{`
        .form { background: #eee; padding: 15px; margin-bottom: 20px; }
        .form-group-row { display: flex; gap: 10px; margin-bottom: 10px; }
        .input-placeholder { padding: 5px; flex: 1; }
        .permissions-grid { display: flex; flex-wrap: wrap; gap: 10px; margin: 10px 0; }
        .checkbox-label { display: flex; align-items: center; gap: 5px; font-size: 0.9rem; }
        .form-actions { display: flex; gap: 10px; margin-top: 10px; }
      `}</style>
        </form>
    );
};

export default RoleForm;
