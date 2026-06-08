import {
  LayoutDashboard,
  FileText,
  Users,
  ShieldCheck,
  BarChart3,
  Settings,
  LogOut,
} from "lucide-react";

import {
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";

export default function SuperAdminSidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const isActive = (path) =>
    location.pathname === path;

  const baseClass =
    "flex items-center gap-3 p-3 rounded-xl transition";

  const activeClass =
    "bg-blue-100 text-blue-600 font-semibold";

  const inactiveClass =
    "hover:bg-blue-50 hover:text-blue-600 text-gray-600";

  return (
    <aside className="w-72 min-h-screen bg-white border-r flex flex-col">

      {/* HEADER */}
      <div className="p-8 border-b">
        <h1 className="text-3xl font-black tracking-tight">
          Lapor
          <span className="text-blue-600">
            Aja
          </span>
        </h1>

        <p className="text-sm text-gray-400 mt-1">
          Super Admin Panel
        </p>
      </div>

      {/* NAVIGATION */}
      <nav className="p-4 space-y-2 flex-1">

        <Link
          to="/superadmin/dashboard"
          className={`${baseClass} ${
            isActive("/superadmin/dashboard")
              ? activeClass
              : inactiveClass
          }`}
        >
          <LayoutDashboard size={20} />
          Dashboard
        </Link>

        <Link
          to="/superadmin/reports"
          className={`${baseClass} ${
            isActive("/superadmin/reports")
              ? activeClass
              : inactiveClass
          }`}
        >
          <FileText size={20} />
          Manage Reports
        </Link>

        <Link
          to="/superadmin/users"
          className={`${baseClass} ${
            isActive("/superadmin/users")
              ? activeClass
              : inactiveClass
          }`}
        >
          <Users size={20} />
          Manage Users
        </Link>

        <Link
          to="/superadmin/manage-admin"
          className={`${baseClass} ${
            isActive("/superadmin/manage-admin")
              ? activeClass
              : inactiveClass
          }`}
        >
          <ShieldCheck size={20} />
          Manage Admin
        </Link>

        <Link
          to="/superadmin/analytics"
          className={`${baseClass} ${
            isActive("/superadmin/analytics")
              ? activeClass
              : inactiveClass
          }`}
        >
          <BarChart3 size={20} />
          Analytics
        </Link>

        <Link
          to="/superadmin/settings"
          className={`${baseClass} ${
            isActive("/superadmin/settings")
              ? activeClass
              : inactiveClass
          }`}
        >
          <Settings size={20} />
          Settings
        </Link>

      </nav>

      {/* FOOTER */}
      <div className="p-4 border-t">

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 p-3 rounded-xl text-red-500 hover:bg-red-50 transition"
        >
          <LogOut size={20} />
          Logout
        </button>

      </div>

    </aside>
  );
}