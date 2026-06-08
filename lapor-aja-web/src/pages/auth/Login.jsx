import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import api from "../../services/api";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] =
    useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post(
        "/auth/login",
        form
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      const role = res.data.user.role;

      if (role === "user") {
        navigate("/user/dashboard");
      }

      if (role === "admin") {
        navigate("/admin/dashboard");
      }

      if (role === "superadmin") {
        navigate("/superadmin/dashboard");
      }

    } catch (err) {
      console.log(err);
      alert("Email atau password salah");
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
              Selamat Datang Kembali
            </h2>

            <p className="mt-5 text-slate-500 text-lg">
              Masuk ke akun Anda untuk melihat
              laporan, memantau status pengaduan,
              dan berinteraksi dengan sistem.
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
                Masuk
              </h2>

              <p className="text-slate-500 mt-2">
                Login untuk melanjutkan ke
                sistem LaporYukk
              </p>

            </div>

            <form
              onSubmit={handleLogin}
              className="space-y-5"
            >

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
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  name="password"
                  placeholder="Password"
                  value={form.password}
                  onChange={handleChange}
                  className="w-full border border-slate-200 rounded-xl pl-12 pr-12 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                  className="absolute right-4 top-4 text-slate-500"
                >
                  {showPassword ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}
                </button>

              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:scale-[1.02] transition"
              >
                Login
              </button>

            </form>

            <p className="text-center mt-6 text-slate-600">

              Belum punya akun?

              <Link
                to="/register"
                className="ml-2 text-blue-600 font-semibold"
              >
                Register
              </Link>

            </p>

          </div>

        </div>

      </div>

    </div>
  );
}