import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Staff from "./pages/Staff";
import Role from "./pages/Role";
import NoAccess from "./pages/NoAccess";
import ProtectedRoutes from "./routes/ProtectedRoutes";
import Layout from "./components/Layout";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/noaccess" element={<NoAccess />} />

          <Route
            path="/staff"
            element={
              <ProtectedRoutes permission="VIEW_STAFF">
                <Staff />
              </ProtectedRoutes>
            }
          />

          <Route
            path="/role"
            element={
              <ProtectedRoutes permission="VIEW_ROLE">
                <Role />
              </ProtectedRoutes>
            }
          />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;