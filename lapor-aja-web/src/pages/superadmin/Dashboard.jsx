import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function Dashboard() {
  const [users, setUsers] = useState([]);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const token =
        localStorage.getItem("token");

      const [userRes, reportRes] =
        await Promise.all([
          api.get("/users", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),

          api.get("/reports", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
        ]);

      setUsers(userRes.data);
      setReports(reportRes.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const totalUsers = users.length;

  const totalAdmins = users.filter(
    (u) => u.role === "admin"
  ).length;

  const totalSuperAdmins = users.filter(
    (u) => u.role === "superadmin"
  ).length;

  const totalReports = reports.length;

  const pendingReports = reports.filter(
    (r) => r.status === "pending"
  ).length;

  const approvedReports = reports.filter(
    (r) => r.status === "approved"
  ).length;

  const rejectedReports = reports.filter(
    (r) => r.status === "rejected"
  ).length;

  const getStatusColor = (status) => {
    if (status === "approved") {
      return "bg-green-100 text-green-700";
    }

    if (status === "rejected") {
      return "bg-red-100 text-red-700";
    }

    if (status === "done") {
      return "bg-blue-100 text-blue-700";
    }

    return "bg-yellow-100 text-yellow-700";
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-xl font-semibold">
        Loading Dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-8 space-y-8">

      {/* HEADER */}
      <div className="bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 text-white rounded-3xl p-8 shadow-xl">
        <h1 className="text-4xl font-bold">
          Super Admin Dashboard
        </h1>

        <p className="mt-3 text-blue-100">
          Kelola seluruh sistem pelaporan,
          pengguna, admin, dan aktivitas
          platform.
        </p>
      </div>

      {/* STATS */}
      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

        <div className="bg-white p-6 rounded-3xl shadow">
          <div className="text-4xl">
            👥
          </div>

          <p className="text-slate-500 mt-3">
            Total Users
          </p>

          <h2 className="text-4xl font-bold mt-2">
            {totalUsers}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow">
          <div className="text-4xl">
            🛡️
          </div>

          <p className="text-slate-500 mt-3">
            Total Admin
          </p>

          <h2 className="text-4xl font-bold mt-2 text-green-600">
            {totalAdmins}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow">
          <div className="text-4xl">
            👑
          </div>

          <p className="text-slate-500 mt-3">
            Super Admin
          </p>

          <h2 className="text-4xl font-bold mt-2 text-purple-600">
            {totalSuperAdmins}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow">
          <div className="text-4xl">
            📄
          </div>

          <p className="text-slate-500 mt-3">
            Total Reports
          </p>

          <h2 className="text-4xl font-bold mt-2 text-blue-600">
            {totalReports}
          </h2>
        </div>

      </div>

      {/* REPORT STATUS */}
      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-3xl">
          <p className="text-yellow-700 font-semibold">
            Pending Reports
          </p>

          <h2 className="text-4xl font-bold mt-3 text-yellow-600">
            {pendingReports}
          </h2>
        </div>

        <div className="bg-green-50 border border-green-200 p-6 rounded-3xl">
          <p className="text-green-700 font-semibold">
            Approved Reports
          </p>

          <h2 className="text-4xl font-bold mt-3 text-green-600">
            {approvedReports}
          </h2>
        </div>

        <div className="bg-red-50 border border-red-200 p-6 rounded-3xl">
          <p className="text-red-700 font-semibold">
            Rejected Reports
          </p>

          <h2 className="text-4xl font-bold mt-3 text-red-600">
            {rejectedReports}
          </h2>
        </div>

      </div>

      {/* REPORTS */}
      <div>

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-2xl font-bold">
            Recent Reports
          </h2>

          <span className="text-slate-500">
            {reports.length} laporan
          </span>

        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

          {reports.slice(0, 6).map((report) => (
            <div
              key={report.id}
              className="bg-white rounded-3xl overflow-hidden shadow hover:shadow-xl transition"
            >

              {/* IMAGE */}
              <div className="relative">

                {report.image ? (
                  <img
                    src={`http://localhost:3000/uploads/${report.image}`}
                    alt={report.title}
                    className="w-full h-56 object-cover cursor-pointer"
                    onClick={() =>
                     navigate(`/superadmin/reports/${report.id}`)
                    }
                  />
                ) : (
                  <div className="h-56 bg-slate-100 flex items-center justify-center text-6xl">
                    📷
                  </div>
                )}

                <span
                  className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                    report.status
                  )}`}
                >
                  {report.status}
                </span>

              </div>

              {/* CONTENT */}
              <div className="p-5">

                <h3
                  className="font-bold text-lg cursor-pointer hover:text-blue-600"
                  onClick={() =>
                    navigate(`/superadmin/reports/${report.id}`)
                  }
                >
                  {report.title}
                </h3>

                <p className="text-slate-500 text-sm mt-2 line-clamp-3">
                  {report.description}
                </p>

                <div className="mt-4 flex justify-between items-center">

                  <span className="text-xs text-slate-400">
                    Report #{report.id}
                  </span>

                  <button
                    onClick={() =>
                      navigate(`/superadmin/reports/${report.id}`)
                    }
                    className="px-4 py-2 bg-blue-600 text-white rounded-xl text-sm hover:bg-blue-700"
                  >
                    Detail
                  </button>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}