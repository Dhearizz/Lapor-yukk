import { Link } from "react-router-dom";
import {
  FaBullhorn,
  FaChartLine,
  FaComments,
  FaShieldAlt,
  FaArrowRight,
  FaReact,
  FaDatabase,
  FaMobileAlt,
  FaServer,
  FaLock,
} from "react-icons/fa";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50">

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          <h1 className="text-3xl font-bold text-blue-600">
            LaporYukk
          </h1>

          <div className="flex gap-4">
            <Link
              to="/login"
              className="px-5 py-2 border border-gray-300 rounded-xl hover:bg-gray-100 transition"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="px-5 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
            >
              Register
            </Link>
          </div>

        </div>
      </nav>

      {/* HERO */}
      <section className="pt-40 pb-24 bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500 text-white">

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

          <div>

            <span className="bg-white/20 px-4 py-2 rounded-full">
              🚀 Sistem Pelaporan Pengaduan Masyarakat
            </span>

            <h1 className="text-6xl font-extrabold mt-6 leading-tight">
              LaporYukk
            </h1>

            <h2 className="text-3xl font-semibold mt-4">
              Solusi Digital Pelaporan Masyarakat
            </h2>

            <p className="mt-6 text-xl text-blue-100">
              Platform berbasis web dan mobile untuk
              menyampaikan pengaduan masyarakat secara
              cepat, transparan, dan mudah dipantau.
            </p>

            <div className="flex gap-4 mt-8">

              <Link
                to="/register"
                className="bg-white text-blue-700 px-8 py-4 rounded-xl font-bold flex items-center gap-2"
              >
                Mulai Sekarang
              </Link>

              <Link
                to="/login"
                className="border border-white px-8 py-4 rounded-xl hover:bg-white hover:text-blue-700 transition"
              >
                Login
              </Link>

            </div>

          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1517048676732-d65bc937f952"
              alt="LaporYukk"
              className="rounded-3xl shadow-2xl"
            />
          </div>

        </div>

      </section>

      {/* FITUR */}
      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-5xl font-bold mb-16">
            Fitur Utama Sistem
          </h2>

          <div className="grid md:grid-cols-4 gap-6">

            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <FaBullhorn size={40} />
              <h3 className="font-bold text-xl mt-5">
                Buat Laporan
              </h3>
              <p className="mt-3 text-gray-500">
                Laporkan permasalahan masyarakat secara online.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <FaChartLine size={40} />
              <h3 className="font-bold text-xl mt-5">
                Status Laporan
              </h3>
              <p className="mt-3 text-gray-500">
                Pantau status pending, approved, dan rejected.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <FaComments size={40} />
              <h3 className="font-bold text-xl mt-5">
                Komentar
              </h3>
              <p className="mt-3 text-gray-500">
                Diskusi dan tanggapan antar pengguna.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <FaShieldAlt size={40} />
              <h3 className="font-bold text-xl mt-5">
                Aman & Terverifikasi
              </h3>
              <p className="mt-3 text-gray-500">
                Menggunakan JWT Authentication.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* TENTANG */}
      <section className="bg-white py-24">

        <div className="max-w-5xl mx-auto px-6 text-center">

          <h2 className="text-5xl font-bold mb-8">
            Tentang LaporYukk
          </h2>

          <p className="text-xl text-gray-600 leading-relaxed">
            LaporYukk merupakan sistem pelaporan pengaduan
            masyarakat berbasis multiplatform yang terdiri
            dari aplikasi web dan mobile. Sistem ini
            memungkinkan masyarakat membuat laporan,
            memberikan komentar, serta memantau
            perkembangan laporan secara transparan.
          </p>

        </div>

      </section>

      {/* ROLE */}
      <section className="py-24 bg-slate-100">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-5xl font-bold text-center mb-16">
            Hak Akses Pengguna
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <h3 className="text-3xl font-bold mb-4">
                User
              </h3>

              <ul className="space-y-3">
                <li>✔ Membuat laporan</li>
                <li>✔ Melihat laporan</li>
                <li>✔ Memberikan komentar</li>
                <li>✔ Tracking status laporan</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <h3 className="text-3xl font-bold mb-4">
                Admin
              </h3>

              <ul className="space-y-3">
                <li>✔ Verifikasi laporan</li>
                <li>✔ Approve laporan</li>
                <li>✔ Reject laporan</li>
                <li>✔ Monitoring laporan</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <h3 className="text-3xl font-bold mb-4">
                Super Admin
              </h3>

              <ul className="space-y-3">
                <li>✔ CRUD User</li>
                <li>✔ CRUD Admin</li>
                <li>✔ Kelola Sistem</li>
                <li>✔ Dashboard Statistik</li>
              </ul>
            </div>

          </div>

        </div>

      </section>

      {/* TEKNOLOGI */}
      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-5xl font-bold mb-16">
            Teknologi Yang Digunakan
          </h2>

          <div className="grid md:grid-cols-5 gap-6">

            <div className="bg-white p-8 rounded-3xl shadow text-center">
              <FaReact size={40} className="mx-auto mb-3" />
              React JS
            </div>

            <div className="bg-white p-8 rounded-3xl shadow text-center">
              <FaMobileAlt size={40} className="mx-auto mb-3" />
              React Native
            </div>

            <div className="bg-white p-8 rounded-3xl shadow text-center">
              <FaServer size={40} className="mx-auto mb-3" />
              Express JS
            </div>

            <div className="bg-white p-8 rounded-3xl shadow text-center">
              <FaDatabase size={40} className="mx-auto mb-3" />
              MySQL
            </div>

            <div className="bg-white p-8 rounded-3xl shadow text-center">
              <FaLock size={40} className="mx-auto mb-3" />
              JWT Auth
            </div>

          </div>

        </div>

      </section>

      {/* ALUR */}
      <section className="bg-slate-900 text-white py-24">

        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-center text-5xl font-bold mb-16">
            Cara Kerja Sistem
          </h2>

          <div className="grid md:grid-cols-5 gap-6 text-center">

            <div>
              <div className="text-6xl font-bold text-blue-400">
                1
              </div>
              <p className="mt-3">
                Registrasi
              </p>
            </div>

            <div>
              <div className="text-6xl font-bold text-blue-400">
                2
              </div>
              <p className="mt-3">
                Login
              </p>
            </div>

            <div>
              <div className="text-6xl font-bold text-blue-400">
                3
              </div>
              <p className="mt-3">
                Buat Laporan
              </p>
            </div>

            <div>
              <div className="text-6xl font-bold text-blue-400">
                4
              </div>
              <p className="mt-3">
                Verifikasi Admin
              </p>
            </div>

            <div>
              <div className="text-6xl font-bold text-blue-400">
                5
              </div>
              <p className="mt-3">
                Selesai
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="bg-blue-600 text-white py-24">

        <div className="max-w-4xl mx-auto text-center px-6">

          <h2 className="text-5xl font-bold">
            Mulai Laporkan Sekarang
          </h2>

          <p className="mt-6 text-xl">
            Jadilah bagian dari perubahan dengan
            melaporkan masalah di lingkungan sekitar.
          </p>

          <Link
            to="/register"
            className="inline-block mt-8 bg-white text-blue-600 px-8 py-4 rounded-2xl font-bold"
          >
            Daftar Sekarang
          </Link>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-white py-8 text-center">

        <h2 className="text-2xl font-bold">
          LaporYukk
        </h2>

        <p className="text-gray-400 mt-2">
          Sistem Pelaporan Pengaduan Masyarakat Multiplatform
        </p>

        <p className="mt-4 text-sm text-gray-500">
          © 2026 LaporYukk. All Rights Reserved.
        </p>

      </footer>

    </div>
  );
}