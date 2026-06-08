import { useEffect, useState } from "react";
import api from "../../services/api";

export default function ManageReports() {
  const [reports, setReports] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadReports();
  }, [filter]);

  const loadReports = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      let url = "/reports";
      if (filter !== "all") url += `?status=${filter}`;

      const res = await api.get(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setReports(res.data);
    } catch (err) {
      console.log(err);
      setError("Gagal load data reports");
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
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      loadReports();
    } catch (err) {
      console.log(err);
      alert("Gagal update status");
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      case "approved":
        return "bg-green-100 text-green-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      case "done":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="space-y-4">

      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          Manage Reports
        </h1>
        <p className="text-gray-500">
          Kelola semua laporan masyarakat
        </p>
      </div>

      {/* FILTER */}
      <div className="flex gap-2 flex-wrap">
        {["all", "pending", "approved", "rejected", "done"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-sm transition ${
              filter === f
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {f.toUpperCase()}
          </button>
        ))}
      </div>

      {/* ERROR */}
      {error && (
        <div className="bg-red-50 text-red-600 p-3 rounded-xl">
          {error}
        </div>
      )}

      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">

        {loading ? (
          <div className="p-6 text-gray-500">Loading reports...</div>
        ) : reports.length === 0 ? (
          <div className="p-6 text-gray-500">Tidak ada laporan</div>
        ) : (
          <table className="w-full text-sm">

            <thead className="bg-gray-50 text-left">
              <tr className="text-gray-600">
                <th className="p-4">User</th>
                <th>Title</th>
                <th>Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {reports.map((r) => (
                <tr key={r.id} className="border-t hover:bg-gray-50">

                  <td className="p-4 font-medium text-gray-700">
                    {r.User?.name || "User"}
                  </td>

                  <td className="text-gray-600">
                    {r.title}
                  </td>

                  <td>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                        r.status
                      )}`}
                    >
                      {r.status}
                    </span>
                  </td>

                  <td className="p-4">
                    <div className="flex gap-2 flex-wrap">

                      <button
                        onClick={() => updateStatus(r.id, "approved")}
                        className="px-3 py-1 text-xs bg-green-500 text-white rounded-lg hover:bg-green-600"
                      >
                        Approve
                      </button>

                      <button
                        onClick={() => updateStatus(r.id, "rejected")}
                        className="px-3 py-1 text-xs bg-red-500 text-white rounded-lg hover:bg-red-600"
                      >
                        Reject
                      </button>

                      <button
                        onClick={() => updateStatus(r.id, "pending")}
                        className="px-3 py-1 text-xs bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
                      >
                        Pending
                      </button>

                      <button
                        onClick={() => updateStatus(r.id, "done")}
                        className="px-3 py-1 text-xs bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                      >
                        Done
                      </button>

                    </div>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        )}

      </div>
    </div>
  );
}