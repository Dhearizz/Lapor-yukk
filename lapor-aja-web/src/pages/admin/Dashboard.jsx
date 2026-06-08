import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalReports: 0,
    pending: 0,
    users: 0,
  });

  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    loadAll();
  }, []);

  const loadAll = async () => {
    try {
      const token = localStorage.getItem("token");

      const [statsRes, reportRes] = await Promise.all([
        api.get("/admin/stats", {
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

      setStats(statsRes.data);
      setReports(reportRes.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem("token");

      await api.put(
        `/reports/${id}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      loadAll();
    } catch (err) {
      console.log(err);
    }
  };

  const getStatusColor = (status) => {
    if (status === "approved")
      return "bg-green-100 text-green-700";

    if (status === "rejected")
      return "bg-red-100 text-red-700";

    return "bg-yellow-100 text-yellow-700";
  };

  if (loading) {
    return (
      <div className="h-screen flex justify-center items-center">
        <div className="text-gray-500 text-lg animate-pulse">
          Loading Dashboard...
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center">

        <div>
          <h1 className="text-4xl font-bold text-slate-800">
            Dashboard Admin
          </h1>

          <p className="text-slate-500 mt-2">
            Kelola seluruh laporan masyarakat
          </p>
        </div>     

      </div>

      {/* STATISTIC */}
      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-3xl shadow border border-slate-100">
          <div className="text-4xl">📄</div>

          <p className="text-slate-500 mt-3">
            Total Reports
          </p>

          <h2 className="text-4xl font-bold mt-2 text-slate-800">
            {stats.totalReports}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow border border-slate-100">
          <div className="text-4xl">⏳</div>

          <p className="text-slate-500 mt-3">
            Pending Reports
          </p>

          <h2 className="text-4xl font-bold mt-2 text-yellow-500">
            {stats.pending}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow border border-slate-100">
          <div className="text-4xl">👥</div>

          <p className="text-slate-500 mt-3">
            Total Users
          </p>

          <h2 className="text-4xl font-bold mt-2 text-green-500">
            {stats.users}
          </h2>
        </div>

      </div>

      {/* REPORT LIST */}
      <div>

        <div className="flex justify-between items-center mb-5">

          <h2 className="text-2xl font-bold text-slate-800">
            Laporan Terbaru
          </h2>

          <span className="text-sm text-slate-500">
            {reports.length} laporan ditemukan
          </span>

        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

          {reports.map((r) => (
            <div
              key={r.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >

              {/* IMAGE */}
              {r.image ? (
                <img
                  src={`http://localhost:3000/uploads/${r.image}`}
                  alt={r.title}
                  className="w-full h-52 object-cover cursor-pointer"
                  onClick={() =>
                    navigate(`/admin/reports/${r.id}`)
                  }
                />
              ) : (
                <div
                  className="h-52 bg-slate-100 flex items-center justify-center text-6xl cursor-pointer"
                  onClick={() =>
                    navigate(`/admin/reports/${r.id}`)
                  }
                >
                  📷
                </div>
              )}

              {/* CONTENT */}
              <div className="p-5">

                <div className="flex justify-between items-start">

                  <h3
                    className="font-bold text-lg cursor-pointer hover:text-blue-600"
                    onClick={() =>
                      navigate(`/admin/reports/${r.id}`)
                    }
                  >
                    {r.title}
                  </h3>

                  <span
                    className={`text-xs px-3 py-1 rounded-full ${getStatusColor(
                      r.status
                    )}`}
                  >
                    {r.status}
                  </span>

                </div>

                <p className="text-slate-500 text-sm mt-3 line-clamp-3">
                  {r.description}
                </p>
                
              </div>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}