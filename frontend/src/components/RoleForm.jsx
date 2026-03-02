import { useState, useEffect } from "react";
import { useData } from "../context/DataContext";

const RoleForm = ({ editItem, onSubmit, onCancel }) => {
    const { permissions } = useData();
    const [form, setForm] = useState({ name: "", status: 1, permissions: [] });

    useEffect(() => {
        if (editItem) {
            setForm({
                name: editItem.name,
                status: editItem.status,
                permissions: editItem.permissions
            });
        } else {
            setForm({ name: "", status: 1, permissions: [] });
        }
    }, [editItem]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name.trim()) return;
        onSubmit(form);
        if (!editItem) setForm({ name: "", status: 1, permissions: [] });
    };

    const togglePermission = (permId) => {
        const newPerms = form.permissions.includes(permId)
            ? form.permissions.filter(p => p !== permId)
            : [...form.permissions, permId];
        setForm({ ...form, permissions: newPerms });
    };

    return (
        <form onSubmit={handleSubmit} className="rbac-form">
            <h3>{editItem ? "Edit Role" : "Create New Role"}</h3>

            <div className="form-group-row">
                <input
                    className="input-field"
                    placeholder="Role Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                />

                <select
                    className="input-field"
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
                <button type="submit" className="primary-btn">
                    {editItem ? "Update Role" : "Create Role"}
                </button>
                {onCancel && (
                    <button type="button" onClick={onCancel} className="secondary-btn">
                        Cancel
                    </button>
                )}
            </div>

            <style>{`
        .rbac-form { 
          background: #eee; 
          padding: 15px; 
          margin-bottom: 20px;
        }
        .form-group-row { display: flex; gap: 10px; margin-bottom: 10px; }
        .input-field { padding: 5px; flex: 1; }
        .permissions-grid { 
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin: 10px 0;
        }
        .checkbox-label { display: flex; align-items: center; gap: 5px; font-size: 0.9rem; }
        .form-actions { display: flex; gap: 10px; }
      `}</style>
        </form>
    );
};

export default RoleForm;
