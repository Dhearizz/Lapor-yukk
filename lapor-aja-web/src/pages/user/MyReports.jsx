import { useEffect, useState } from "react";
import UserLayout from "../../layouts/UserLayout";
import api from "../../services/api";
import { Link } from "react-router-dom";

export default function MyReports() {
  const [reports, setReports] = useState([]);

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
  });

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/reports/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setReports(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const openEdit = (report) => {
    setSelectedReport(report);

    setForm({
      title: report.title,
      description: report.description,
    });

    setIsEditOpen(true);
  };

  const saveEdit = async () => {
    try {
      const token = localStorage.getItem("token");

      await api.put(
        `/reports/${selectedReport.id}`,
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setIsEditOpen(false);
      setSelectedReport(null);

      load();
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

  return (
    <UserLayout>

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">

        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Riwayat Laporan
          </h2>

          <p className="text-gray-500">
            {reports.length} laporan ditemukan
          </p>
        </div>

      </div>

      {/* EMPTY STATE */}
      {reports.length === 0 && (
        <div className="bg-white rounded-3xl p-16 text-center shadow">

          <div className="text-7xl mb-4">
            📭
          </div>

          <h2 className="text-2xl font-bold">
            Belum Ada Laporan
          </h2>

          <p className="text-gray-500 mt-2">
            Kamu belum pernah membuat laporan.
          </p>

          <Link
            to="/user/create-report"
            className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl"
          >
            Buat Laporan Pertama
          </Link>

        </div>
      )}

      {/* LIST REPORT */}
      <div className="grid lg:grid-cols-2 gap-8">

        {reports.map((r) => (

          <div
            key={r.id}
            className="bg-white rounded-3xl shadow-md hover:shadow-2xl transition overflow-hidden border border-gray-100"
          >

            {r.image ? (
              <img
                src={`http://localhost:3000/uploads/${r.image}`}
                alt={r.title}
                className="h-60 w-full object-cover"
              />
            ) : (
              <div className="h-60 bg-gray-100 flex items-center justify-center text-6xl">
                📷
              </div>
            )}

            <div className="p-6">

              <div className="flex justify-between items-start gap-4">

                <h2 className="text-xl font-bold text-gray-800">
                  {r.title}
                </h2>

                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(
                    r.status
                  )}`}
                >
                  {r.status}
                </span>

              </div>

              <p className="text-gray-600 mt-4 line-clamp-3">
                {r.description}
              </p>

              <div className="flex gap-4 mt-6">

                <Link
                  to={`/user/report/${r.id}`}
                  className="text-blue-600 font-semibold"
                >
                  Detail
                </Link>

                <button
                  onClick={() => openEdit(r)}
                  className="text-yellow-600 font-semibold"
                >
                  Edit
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

      {/* MODAL EDIT */}
      {isEditOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

          <div className="bg-white w-[500px] rounded-3xl p-6">

            <h2 className="text-xl font-bold mb-4">
              Edit Laporan
            </h2>

            <input
              className="w-full border p-3 rounded-xl mb-3"
              value={form.title}
              onChange={(e) =>
                setForm({
                  ...form,
                  title: e.target.value,
                })
              }
            />

            <textarea
              rows={4}
              className="w-full border p-3 rounded-xl mb-4"
              value={form.description}
              onChange={(e) =>
                setForm({
                  ...form,
                  description: e.target.value,
                })
              }
            />

            <div className="flex justify-end gap-3">

              <button
                onClick={() => setIsEditOpen(false)}
                className="px-4 py-2"
              >
                Batal
              </button>

              <button
                onClick={saveEdit}
                className="bg-blue-600 text-white px-4 py-2 rounded-xl"
              >
                Simpan
              </button>

            </div>

          </div>

        </div>
      )}
    </UserLayout>
  );
}