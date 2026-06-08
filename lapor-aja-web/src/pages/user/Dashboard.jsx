import { useEffect, useState } from "react";
import UserLayout from "../../layouts/UserLayout";
import api from "../../services/api";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [reports, setReports] = useState([]);

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    try {
      const token =
        localStorage.getItem("token");

      const res = await api.get(
        "/reports",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setReports(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const total = reports.length;

  const pending = reports.filter(
    (r) => r.status === "pending"
  ).length;

  const approved = reports.filter(
    (r) => r.status === "approved"
  ).length;

  const rejected = reports.filter(
    (r) => r.status === "rejected"
  ).length;

  const getStatusColor = (status) => {
    if (status === "approved")
      return "bg-green-100 text-green-700";

    if (status === "rejected")
      return "bg-red-100 text-red-700";

    return "bg-yellow-100 text-yellow-700";
  };

  return (
    <UserLayout>
      {/* HERO */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-3xl p-8 text-white shadow-xl">
        <h1 className="text-4xl font-bold">
          Selamat Datang, {user?.name} 👋
        </h1>

        <p className="mt-2 opacity-90">
          Pantau laporan dan perkembangan
          pengaduan Anda.
        </p>
      </div>

      {/* STATISTIK */}
      <div className="grid md:grid-cols-4 gap-5 mt-8">
        <div className="bg-white rounded-3xl p-6 shadow">
          <p className="text-gray-500">
            Total Laporan
          </p>

          <h2 className="text-4xl font-bold mt-2 text-blue-600">
            {total}
          </h2>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow">
          <p className="text-gray-500">
            Pending
          </p>

          <h2 className="text-4xl font-bold mt-2 text-yellow-500">
            {pending}
          </h2>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow">
          <p className="text-gray-500">
            Approved
          </p>

          <h2 className="text-4xl font-bold mt-2 text-green-600">
            {approved}
          </h2>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow">
          <p className="text-gray-500">
            Rejected
          </p>

          <h2 className="text-4xl font-bold mt-2 text-red-500">
            {rejected}
          </h2>
        </div>
      </div>

      {/* LAPORAN TERBARU */}
      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-5">
          Laporan Terbaru
        </h2>

        {reports.length === 0 ? (
          <div className="bg-white rounded-3xl shadow p-10 text-center text-gray-400">
            Belum ada laporan
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {reports
              .map((report) => (
                <Link
                  key={report.id}
                  to={`/user/report/${report.id}`}
                  className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition block"
                >
                  {report.image ? (
                    <img
                      src={`http://localhost:3000/uploads/${report.image}`}
                      alt={report.title}
                      className="w-full h-56 object-cover"
                    />
                  ) : (
                    <div className="h-56 bg-slate-100 flex items-center justify-center text-6xl">
                      📷
                    </div>
                  )}

                  <div className="p-5">
                    <div className="flex justify-between items-start">
                      <h3 className="font-bold text-lg">
                        {report.title}
                      </h3>

                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(
                          report.status
                        )}`}
                      >
                        {report.status}
                      </span>
                    </div>

                    <p className="text-gray-500 mt-3 line-clamp-3">
                      {report.description}
                    </p>

                    <div className="mt-4 text-sm text-gray-400">
                      {new Date(
                        report.createdAt
                      ).toLocaleDateString(
                        "id-ID"
                      )}
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        )}
      </div>
    </UserLayout>
  );
}