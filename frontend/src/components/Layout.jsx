import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import { hasPermission } from "../utils/permissions";

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const { roles, permissions } = useData();
  const navigate = useNavigate();

  // Handle Logout button
  const handleLogout = () => {
    logout();
    navigate("/"); // Redirect to root after logout
  };

  return (
    <div className="layout">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <h3> App</h3>
        <p>Welcome, {user?.name}</p>

        <nav>
          <ul>
            <li><Link to="/dashboard">Dashboard</Link></li>

            {/* 1. Only show Staff link if user has 'VIEW_STAFF' permission */}
            {hasPermission(user, roles, "VIEW_STAFF", permissions) && (
              <li><Link to="/staff">Staff</Link></li>
            )}

            {/* 2. Only show Role link if user has 'VIEW_ROLE' permission */}
            {hasPermission(user, roles, "VIEW_ROLE", permissions) && (
              <li><Link to="/role">Role</Link></li>
            )}
          </ul>
        </nav>

        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </aside>

      {/* Main Content Area */}
      <main className="content">
        {children}
      </main>

      <style>{`
        .layout { display: flex; }
        .sidebar { width: 200px; background: #ddd; padding: 15px; min-height: 100vh; }
        .sidebar ul { list-style: none; padding: 0; }
        .sidebar li { margin-bottom: 10px; }
        .content { flex: 1; padding: 20px; }
      `}</style>
    </div>
  );
};

export default Layout;
