import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaLock,
} from "react-icons/fa";
import api from "../../services/api";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await api.post("/auth/register", form);

      alert("Register berhasil");

      navigate("/login");
    } catch (err) {
      console.log(err);
      alert("Register gagal");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 flex items-center justify-center px-6">

      <div className="w-full max-w-6xl grid lg:grid-cols-2 bg-white rounded-[32px] overflow-hidden shadow-2xl">

        {/* LEFT */}

        <div className="p-14 flex flex-col justify-center bg-gradient-to-br from-white to-blue-50">

          <div>

            <h1 className="text-6xl font-black text-slate-900">
              Lapor
              <span className="text-blue-600">
                Yukk
              </span>
            </h1>

            <div className="w-28 h-1 bg-blue-600 rounded-full mt-4"></div>

            <h2 className="mt-8 text-3xl font-bold text-slate-800 leading-snug">
              Sistem Pelaporan Pengaduan
              Masyarakat Modern
            </h2>

            <p className="mt-5 text-slate-500 text-lg">
              Laporkan berbagai masalah
              lingkungan, fasilitas umum,
              dan pelayanan publik secara
              cepat, transparan, dan mudah.
            </p>

          </div>

          <div className="mt-12 space-y-4">

            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
              <span className="text-slate-600">
                Tracking status laporan
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
              <span className="text-slate-600">
                Verifikasi admin
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
              <span className="text-slate-600">
                Komentar & tindak lanjut
              </span>
            </div>

          </div>

        </div>

        {/* RIGHT */}

        <div className="flex items-center justify-center p-10 bg-white">

          <div className="w-full max-w-md">

            <div className="mb-8">

              <h2 className="text-4xl font-bold text-slate-900">
                Buat Akun
              </h2>

              <p className="text-slate-500 mt-2">
                Daftar untuk mulai menggunakan
                LaporYukk
              </p>

            </div>

            <form
              onSubmit={handleRegister}
              className="space-y-5"
            >

              <div className="relative">

                <FaUser className="absolute left-4 top-4 text-slate-400" />

                <input
                  type="text"
                  name="name"
                  placeholder="Nama Lengkap"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full border border-slate-200 rounded-xl pl-12 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

              </div>

              <div className="relative">

                <FaEnvelope className="absolute left-4 top-4 text-slate-400" />

                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full border border-slate-200 rounded-xl pl-12 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

              </div>

              <div className="relative">

                <FaLock className="absolute left-4 top-4 text-slate-400" />

                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={form.password}
                  onChange={handleChange}
                  className="w-full border border-slate-200 rounded-xl pl-12 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:scale-[1.02] transition"
              >
                Register
              </button>

            </form>

            <p className="text-center mt-6 text-slate-600">

              Sudah punya akun?

              <Link
                to="/login"
                className="ml-2 text-blue-600 font-semibold"
              >
                Login
              </Link>

            </p>

          </div>

        </div>

      </div>

    </div>
  );
}