import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import { hasPermission } from "../utils/permissions";

const Layout = ({ children }) => {
  const { user, setUser } = useAuth();
  const { roles, permissions } = useData();
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    navigate("/noaccess");
  };

  const navItems = [
    { name: "Dashboard", path: "/", permission: null },
    { name: "Staff Management", path: "/staff", permission: "VIEW_STAFF" },
    { name: "Role Management", path: "/role", permission: "VIEW_ROLE" },
  ];

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h3>RBAC System</h3>
          {user && <p>Welcome, {user.name}</p>}
        </div>
        <nav>
          <ul>
            {navItems.map((item) => (
              (!item.permission || hasPermission(user, roles, item.permission, permissions)) && (
                <li key={item.path}>
                  <Link to={item.path}>{item.name}</Link>
                </li>
              )
            ))}
          </ul>
        </nav>
        <div className="sidebar-footer">
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
      </aside>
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
