import {
  Home,
  FileText,
  PlusCircle,
  User,
  LogOut
} from "lucide-react";

import { Link, useNavigate, useLocation } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  // cek route aktif
  const isActive = (path) => location.pathname === path;

  const baseClass =
    "flex items-center gap-3 p-3 rounded-xl transition";

  const activeClass =
    "bg-blue-100 text-blue-600 font-semibold";

  const inactiveClass =
    "hover:bg-blue-50 hover:text-blue-600 text-gray-600";

  return (
    <aside className="w-72 bg-white shadow-xl min-h-screen flex flex-col">

      {/* HEADER */}
      <div className="p-8 border-b">
        <h1 className="text-3xl font-black tracking-tight">
          Lapor<span className="text-blue-600">Aja</span>
        </h1>
        <p className="text-sm text-gray-400 mt-1">
          Sistem Pengaduan Masyarakat
        </p>
      </div>

      {/* NAV */}
      <nav className="p-4 space-y-2 flex-1">

        <Link
          to="/user/dashboard"
          className={`${baseClass} ${
            isActive("/user/dashboard") ? activeClass : inactiveClass
          }`}
        >
          <Home size={20} />
          Dashboard
        </Link>

        <Link
          to="/user/create-report"
          className={`${baseClass} ${
            isActive("/user/create-report") ? activeClass : inactiveClass
          }`}
        >
          <PlusCircle size={20} />
          Buat Laporan
        </Link>

        <Link
          to="/user/reports"
          className={`${baseClass} ${
            isActive("/user/reports") ? activeClass : inactiveClass
          }`}
        >
          <FileText size={20} />
          Laporan Saya
        </Link>

        <Link
          to="/user/profile"
          className={`${baseClass} ${
            isActive("/user/profile") ? activeClass : inactiveClass
          }`}
        >
          <User size={20} />
          Profile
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