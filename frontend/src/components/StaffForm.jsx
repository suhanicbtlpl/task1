import { useState, useEffect } from "react";
import { useData } from "../context/DataContext";

const StaffForm = ({ editItem, onSubmit, onCancel }) => {
    const { roles } = useData();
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
            setForm({ name: "", phoneNo: "", email: "", password: "", roleId: "" });
        }
    }, [editItem]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name.trim() || !form.roleId) return;
        onSubmit(form);
        if (!editItem) setForm({ name: "", phoneNo: "", email: "", password: "", roleId: "" });
    };

    return (
        <form onSubmit={handleSubmit} className="rbac-form">
            <h3>{editItem ? "Edit Staff" : "Add New Staff"}</h3>

            <div className="form-grid">
                <div className="form-group">
                    <label>Full Name</label>
                    <input
                        className="input-field"
                        placeholder="Staff Name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Email Address</label>
                    <input
                        className="input-field"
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
                        className="input-field"
                        placeholder="Phone Number"
                        value={form.phoneNo}
                        onChange={(e) => setForm({ ...form, phoneNo: e.target.value })}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Password</label>
                    <input
                        className="input-field"
                        type="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                        required={!editItem}
                    />
                </div>

                <div className="form-group">
                    <label>Assign Role</label>
                    <select
                        className="input-field"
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
                <button type="submit" className="primary-btn">
                    {editItem ? "Update Staff" : "Add Staff"}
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
        .form-grid { 
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 15px;
        }
        .form-group { display: flex; flex-direction: column; }
        .form-group label { font-size: 0.85rem; font-weight: bold; color: #495057; }
        .input-field { 
          padding: 5px; 
          border: 1px solid #ced4da; 
          border-radius: 4px; 
        }
        .form-actions { display: flex; gap: 10px; }
        .primary-btn { 
          background: #28a745; 
          color: white; 
          border: none; 
          padding: 10px 20px; 
          border-radius: 4px; 
          cursor: pointer;
        }
        .secondary-btn { 
          background: #6c757d; 
          color: white; 
          border: none; 
          padding: 10px 20px; 
          border-radius: 4px; 
          cursor: pointer;
        }
      `}</style>
        </form>
    );
};

export default StaffForm;
