import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import { hasPermission } from "../utils/permissions";

const ProtectedRoutes = ({ permission, children }) => {

  const { user } = useAuth();
  const { roles, permissions } = useData();

  // If no logged in user
  if (!user) {
    return <Navigate to="/noaccess" replace />;
  }

  // If permission required
  if (permission && !hasPermission(user, roles, permission, permissions)) {
    return <Navigate to="/noaccess" replace />;
  }

  return children;
};

export default ProtectedRoutes;