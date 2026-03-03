import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Staff from "./pages/Staff";
import Role from "./pages/Role";
import NoAccess from "./pages/NoAccess";
import Login from "./pages/Login";
import ProtectedRoutes from "./routes/ProtectedRoutes";
import Layout from "./components/Layout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />

        {/* Protected Routes wrapped in Layout */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoutes>
              <Layout><Dashboard /></Layout>
            </ProtectedRoutes>
          }
        />

        <Route
          path="/staff"
          element={
            <ProtectedRoutes permission="VIEW_STAFF">
              <Layout><Staff /></Layout>
            </ProtectedRoutes>
          }
        />

        <Route
          path="/role"
          element={
            <ProtectedRoutes permission="VIEW_ROLE">
              <Layout><Role /></Layout>
            </ProtectedRoutes>
          }
        />

        <Route path="/noaccess" element={<NoAccess />} />

        {/* Redirect root to dashboard (which will redirect to login if not auth) */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;