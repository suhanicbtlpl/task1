import { useState } from "react";
import { useData } from "../context/DataContext";
import { useAuth } from "../context/AuthContext";
import { hasPermission } from "../utils/permissions";
import StaffForm from "../components/StaffForm";

export default function Staff() {
  const { staff, setStaff, roles, permissions } = useData();
  const { user } = useAuth();

  const [editItem, setEditItem] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const canCreate = hasPermission(user, roles, "CREATE_STAFF", permissions);
  const canUpdate = hasPermission(user, roles, "UPDATE_STAFF", permissions);
  const canDelete = hasPermission(user, roles, "DELETE_STAFF", permissions);

  const handleCreate = (formData) => {
    setStaff([...staff, { ...formData, id: "s" + Date.now() }]);
    setShowForm(false);
  };

  const handleUpdate = (formData) => {
    setStaff(staff.map(s => s.id === editItem.id ? { ...formData, id: editItem.id } : s));
    setEditItem(null);
    setShowForm(false);
  };

  const handleDelete = (id) => {
    setStaff(staff.filter(s => s.id !== id));
  };

  return (
    <div className="card">
      <div className="page-header">
        <h2>Staff Management</h2>
        {canCreate && !showForm && (
          <button className="primary-btn" onClick={() => setShowForm(true)}>+ Add Staff</button>
        )}
      </div>

      {showForm && (
        <StaffForm
          editItem={editItem}
          onSubmit={editItem ? handleUpdate : handleCreate}
          onCancel={() => {
            setShowForm(false);
            setEditItem(null);
          }}
        />
      )}

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Contact Info</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {staff.map(s => {
              const role = roles.find(r => r.id === s.roleId);
              return (
                <tr key={s.id}>
                  <td><strong>{s.name}</strong></td>
                  <td>
                    <div className="contact-info">
                      <span>📧 {s.email}</span>
                      <span>📞 {s.phoneNo}</span>
                    </div>
                  </td>
                  <td><span className="role-badge">{role?.name || "No Role"}</span></td>
                  <td>
                    {canUpdate && (
                      <button onClick={() => {
                        setEditItem(s);
                        setShowForm(true);
                      }} className="edit-btn">Edit</button>
                    )}
                    {canDelete && (
                      <button onClick={() => handleDelete(s.id)} className="delete-btn">Delete</button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <style>{`
        .page-header { display: flex; justify-content: space-between; margin-bottom: 10px; }
        table { width: 100%; border-collapse: collapse; }
        th, td { text-align: left; padding: 8px; border-bottom: 1px solid #ccc; }
        .contact-info { display: flex; flex-direction: column; font-size: 0.8rem; }
      `}</style>
    </div>
  );
}
