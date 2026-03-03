import { useState } from "react";
import { useData } from "../context/DataContext";
import { useAuth } from "../context/AuthContext";
import { hasPermission } from "../utils/permissions";
import RoleForm from "../components/RoleForm";

export default function Role() {
  // Grab our data and current user from global Context
  const { roles, setRoles, permissions } = useData();
  const { user } = useAuth();

  // Local state for UI: "Which role am I editing?" and "Should I show the role form?"
  const [editItem, setEditItem] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // Check user permissions for these actions
  const canCreate = hasPermission(user, roles, "CREATE_ROLE", permissions);
  const canUpdate = hasPermission(user, roles, "UPDATE_ROLE", permissions);
  const canDelete = hasPermission(user, roles, "DELETE_ROLE", permissions);

  // Function to delete a role (prevents deleting the ADMIN role)
  const handleDelete = (id) => {
    if (id === "r1") return alert("Cannot delete Admin role");

    // --- SECURITY CHECK ---
    if (!canDelete) {
      return alert("Security Alert: You don't have permission to delete roles.");
    }
    // ----------------------

    if (window.confirm("Delete this role?")) {
      setRoles(roles.filter(r => r.id !== id));
    }
  };

  // Helper function to turn numeric status (0, 1, 2) into readable text
  const getStatusLabel = (status) => {
    const labels = { 0: "Inactive", 1: "Active", 2: "Suspended" };
    return labels[status] || "Unknown";
  };

  // Helper to reset and close the form
  const closeForm = () => {
    setShowForm(false);
    setEditItem(null);
  };

  return (
    <div className="card">
      <div className="page-header">
        <h2>Role Management</h2>
        {/* Only show "Create Role" button if user has permission and form is hidden */}
        {canCreate && !showForm && (
          <button className="primary-btn" onClick={() => setShowForm(true)}>+ Create Role</button>
        )}
      </div>

      {/* Show the RoleForm component if 'showForm' is true */}
      {showForm && (
        <RoleForm
          editItem={editItem}
          onCancel={closeForm}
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
                    {/* Show a small tag for each permission this role has */}
                    {role.permissions.map(pId => {
                      const p = permissions.find(per => per.id === pId);
                      return <span key={pId} className="tag">{p?.name || pId}</span>;
                    })}
                  </div>
                </td>
                <td>
                  {/* Show Edit button if user has permission */}
                  {canUpdate && (
                    <button onClick={() => {
                      setEditItem(role);
                      setShowForm(true);
                    }} className="edit-btn">Edit</button>
                  )}
                  {/* Show Delete button if user has permission (and it's not Admin) */}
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
