import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import UserLayout from "../../layouts/UserLayout";

export default function CreateReport() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  // image state
  const [image, setImage] = useState(null);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
  try {
    const token = localStorage.getItem("token");

    const res = await api.get("/categories", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    console.log("RAW RESPONSE:", res);
    console.log("DATA RESPONSE:", res.data);

    const data = res.data?.data || res.data || [];

    setCategories(Array.isArray(data) ? data : []);
  } catch (err) {
    console.log("ERROR LOAD CATEGORIES:", err.response?.data || err.message);
    setCategories([]);
  }
};

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !description || !categoryId) {
      alert("Lengkapi semua data terlebih dahulu");
      return;
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      // FORM DATA (UPLOAD FILE)
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("categoryId", categoryId);

      if (image) {
        formData.append("image", image);
      }

      await api.post("/reports", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          // ❌ JANGAN set Content-Type (biar axios auto handle boundary)
        },
      });

      navigate("/user/reports");
    } catch (err) {
      console.log("REPORT ERROR:", err);
      alert("Gagal membuat laporan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <UserLayout>
      <div className="max-w-4xl mx-auto">

        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-800">
            Buat Laporan
          </h1>
          <p className="text-slate-500 mt-2">
            Laporkan masalah yang terjadi di lingkungan sekitar Anda.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100">

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* TITLE */}
            <div>
              <label className="block mb-2 font-semibold text-slate-700">
                Judul Laporan
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full border border-slate-200 rounded-xl p-4"
                placeholder="Contoh: Jalan Rusak"
              />
            </div>

            {/* IMAGE */}
            <div>
              <label className="block mb-2 font-semibold text-slate-700">
                Upload Foto
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0])}
                className="w-full border border-slate-200 rounded-xl p-4"
              />
            </div>

            {/* CATEGORY */}
            <div>
              <label className="block mb-2 font-semibold text-slate-700">
                Kategori
              </label>

              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full border border-slate-200 rounded-xl p-4"
              >
                <option value="">Pilih Kategori</option>

                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* DESCRIPTION */}
            <div>
              <label className="block mb-2 font-semibold text-slate-700">
                Deskripsi
              </label>

              <textarea
                rows="6"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full border border-slate-200 rounded-xl p-4"
                placeholder="Jelaskan laporan..."
              />
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl bg-blue-600 text-white font-semibold"
            >
              {loading ? "Mengirim..." : "Kirim Laporan"}
            </button>

          </form>
        </div>
      </div>
    </UserLayout>
  );
} 