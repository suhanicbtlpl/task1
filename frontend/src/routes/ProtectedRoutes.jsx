import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import { hasPermission } from "../utils/permissions";

const ProtectedRoutes = ({ permission, children }) => {

  const { user } = useAuth();
  const { roles, permissions } = useData();

  // If no logged in user, go to login page
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // If permission required
  if (permission && !hasPermission(user, roles, permission, permissions)) {
    return <Navigate to="/noaccess" replace />;
  }

  return children;
};

export default ProtectedRoutes;