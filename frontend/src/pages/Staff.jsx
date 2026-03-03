import { useState } from "react";
import { useData } from "../context/DataContext";
import { useAuth } from "../context/AuthContext";
import { hasPermission } from "../utils/permissions";
import StaffForm from "../components/StaffForm";

export default function Staff() {
  // Grab data from our global context
  const { staff, setStaff, roles, permissions } = useData();
  const { user } = useAuth(); // Current logged-in user

  // Local state to manage UI: "Which staff am I editing?" and "Should I show the form?"
  const [editItem, setEditItem] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // Check if the current user has access to these actions
  const canCreate = hasPermission(user, roles, "CREATE_STAFF", permissions);
  const canUpdate = hasPermission(user, roles, "UPDATE_STAFF", permissions);
  const canDelete = hasPermission(user, roles, "DELETE_STAFF", permissions);

  // Function to delete staff member
  const handleDelete = (id) => {
    // --- SECURITY CHECK ---
    if (!canDelete) {
      return alert("Security Alert: You don't have permission to delete staff.");
    }
    // ----------------------

    if (window.confirm("Are you sure?")) {
      setStaff(staff.filter(s => s.id !== id));
    }
  };

  // Function to reset and close the form
  const closeForm = () => {
    setShowForm(false);
    setEditItem(null);
  };

  return (
    <div className="card">
      <div className="page-header">
        <h2>Staff Management</h2>
        {/* Only show "Add Staff" button if user has permission and form is hidden */}
        {canCreate && !showForm && (
          <button className="primary-btn" onClick={() => setShowForm(true)}>Add Staff</button>
        )}
      </div>

      {/* Show the StaffForm component if 'showForm' is true */}
      {showForm && (
        <StaffForm
          editItem={editItem}
          onCancel={closeForm}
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
              // Find the name of the role for this staff member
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
                    {/* Show Edit button if user has permission */}
                    {canUpdate && (
                      <button onClick={() => {
                        setEditItem(s);
                        setShowForm(true);
                      }} className="edit-btn">Edit</button>
                    )}
                    {/* Show Delete button if user has permission */}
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
