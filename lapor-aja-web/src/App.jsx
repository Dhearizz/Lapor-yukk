import { BrowserRouter, Routes, Route } from "react-router-dom";

// PUBLIC
import LandingPage from "./pages/LandingPage";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

// USER
import UserDashboard from "./pages/user/Dashboard";
import CreateReport from "./pages/user/CreateReport";
import ReportDetail from "./pages/user/ReportDetail";
import MyReports from "./pages/user/MyReports";
import Profile from "./pages/user/Profile";

// ADMIN
import AdminLayout from "./layouts/AdminLayout";
import AdminDashboard from "./pages/admin/Dashboard";
import ManageReport from "./pages/admin/ManageReport";
import ManageUser from "./pages/admin/ManageUser";
import AdminReportDetail from "./pages/admin/AdminReportDetail";
import Analytics from "./pages/admin/analytics";

// SUPER ADMIN
import SuperAdminLayout from "./layouts/SuperAdminLayout";
import SuperAdminDashboard from "./pages/superadmin/Dashboard";
import ManageAdmin from "./pages/superadmin/ManageAdmin";
import Settings from "./pages/superadmin/Settings";

// COMPONENT
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= PUBLIC ================= */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ================= USER ================= */}
        <Route
          path="/user/dashboard"
          element={
            <ProtectedRoute role="user">
              <UserDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/user/create-report"
          element={
            <ProtectedRoute role="user">
              <CreateReport />
            </ProtectedRoute>
          }
        />

        <Route
          path="/user/reports"
          element={
            <ProtectedRoute role="user">
              <MyReports />
            </ProtectedRoute>
          }
        />

        <Route
          path="/user/profile"
          element={
            <ProtectedRoute role="user">
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/user/report/:id"
          element={
            <ProtectedRoute role="user">
              <ReportDetail />
            </ProtectedRoute>
          }
        />

        {/* ================= ADMIN ================= */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout>
                <AdminDashboard />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

       <Route
          path="/admin/reports/:id"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout>
                <AdminReportDetail />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/reports"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout>
                <ManageReport />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/users"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout>
                <ManageUser />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/analytics"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout>
                <Analytics />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        {/* ================= SUPER ADMIN ================= */}
        <Route
          path="/superadmin/dashboard"
          element={
            <ProtectedRoute role="superadmin">
              <SuperAdminLayout>
                <SuperAdminDashboard />
              </SuperAdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/superadmin/manage-admin"
          element={
            <ProtectedRoute role="superadmin">
              <SuperAdminLayout>
                <ManageAdmin />
              </SuperAdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/superadmin/users"
          element={
            <ProtectedRoute role="superadmin">
              <SuperAdminLayout>
                <ManageUser />
              </SuperAdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/superadmin/reports/:id"
          element={
            <ProtectedRoute role="superadmin">
              <SuperAdminLayout>
                <AdminReportDetail />
              </SuperAdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/superadmin/analytics"
          element={
            <ProtectedRoute role="superadmin">
              <SuperAdminLayout>
                <Analytics />
              </SuperAdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/superadmin/settings"
          element={
            <ProtectedRoute role="superadmin">
              <SuperAdminLayout>
                <Settings />
              </SuperAdminLayout>
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}