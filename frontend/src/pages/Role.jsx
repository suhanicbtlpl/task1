import { useState } from "react";
import { useData } from "../context/DataContext";
import { useAuth } from "../context/AuthContext";
import { hasPermission } from "../utils/permissions";
import RoleForm from "../components/RoleForm";

export default function Role() {
  const { roles, setRoles, permissions } = useData();
  const { user } = useAuth();

  const [editItem, setEditItem] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const canCreate = hasPermission(user, roles, "CREATE_ROLE", permissions);
  const canUpdate = hasPermission(user, roles, "UPDATE_ROLE", permissions);
  const canDelete = hasPermission(user, roles, "DELETE_ROLE", permissions);

  const handleCreate = (formData) => {
    setRoles([...roles, { ...formData, id: "r" + Date.now() }]);
    setShowForm(false);
  };

  const handleUpdate = (formData) => {
    setRoles(roles.map(r => r.id === editItem.id ? { ...formData, id: editItem.id } : r));
    setEditItem(null);
    setShowForm(false);
  };

  const handleDelete = (id) => {
    if (id === "r1") return alert("Cannot delete Admin role");
    setRoles(roles.filter(r => r.id !== id));
  };

  const getStatusLabel = (status) => {
    const labels = { 0: "Inactive", 1: "Active", 2: "Suspended" };
    return labels[status] || "Unknown";
  };

  return (
    <div className="card">
      <div className="page-header">
        <h2>Role Management</h2>
        {canCreate && !showForm && (
          <button className="primary-btn" onClick={() => setShowForm(true)}>+ Create Role</button>
        )}
      </div>

      {showForm && (
        <RoleForm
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
              <th>Role Name</th>
              <th>Status</th>
              <th>Permissions</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {roles.map(role => (
              <tr key={role.id}>
                <td><strong>{role.name}</strong></td>
                <td>
                  <span className={`status-badge status-${role.status}`}>
                    {getStatusLabel(role.status)}
                  </span>
                </td>
                <td>
                  <div className="tags">
                    {role.permissions.map(pId => {
                      const p = permissions.find(per => per.id === pId);
                      return <span key={pId} className="tag">{p?.name || pId}</span>;
                    })}
                  </div>
                </td>
                <td>
                  {canUpdate && (
                    <button onClick={() => {
                      setEditItem(role);
                      setShowForm(true);
                    }} className="edit-btn">Edit</button>
                  )}
                  {canDelete && role.id !== "r1" && (
                    <button onClick={() => handleDelete(role.id)} className="delete-btn">Delete</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <style>{`
        .page-header { display: flex; justify-content: space-between; margin-bottom: 10px; }
        table { width: 100%; border-collapse: collapse; }
        th, td { text-align: left; padding: 8px; border-bottom: 1px solid #ccc; }
        .tags { display: flex; flex-wrap: wrap; gap: 5px; }
        .tag { background: #eee; font-size: 0.8rem; padding: 2px 5px; }
      `}</style>
    </div>
  );
}
