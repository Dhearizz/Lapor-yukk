import {
  Home,
  FileText,
  Users,
  BarChart3,
  LogOut
} from "lucide-react";

import { Link, useNavigate, useLocation } from "react-router-dom";

export default function SidebarAdmin() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  const baseClass =
    "flex items-center gap-3 p-3 rounded-xl transition";

  const activeClass =
    "bg-blue-100 text-blue-600 font-semibold";

  const inactiveClass =
    "hover:bg-blue-50 hover:text-blue-600 text-gray-600";

  return (
    <aside className="h-screen flex flex-col bg-white border-r">

      {/* HEADER */}
      <div className="p-8 border-b">
        <h1 className="text-3xl font-black tracking-tight">
          Admin<span className="text-blue-600">Panel</span>
        </h1>
        <p className="text-sm text-gray-400 mt-1">
          SaaS Control Dashboard
        </p>
      </div>

      {/* NAV */}
      <nav className="p-4 space-y-2 flex-1">

        <Link
          to="/admin/dashboard"
          className={`${baseClass} ${
            isActive("/admin/dashboard") ? activeClass : inactiveClass
          }`}
        >
          <Home size={20} />
          Dashboard
        </Link>

        <Link
          to="/admin/reports"
          className={`${baseClass} ${
            isActive("/admin/reports") ? activeClass : inactiveClass
          }`}
        >
          <FileText size={20} />
          Manage Reports
        </Link>

        <Link
          to="/admin/users"
          className={`${baseClass} ${
            isActive("/admin/users") ? activeClass : inactiveClass
          }`}
        >
          <Users size={20} />
          Manage Users
        </Link>

        <Link
          to="/admin/analytics"
          className={`${baseClass} ${
            isActive("/admin/analytics") ? activeClass : inactiveClass
          }`}
        >
          <BarChart3 size={20} />
          Analytics
        </Link>

      </nav>

      {/* LOGOUT */}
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