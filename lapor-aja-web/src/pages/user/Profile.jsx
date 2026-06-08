import UserLayout from "../../layouts/UserLayout";

export default function Profile() {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  return (
    <UserLayout>
      <div className="max-w-5xl mx-auto">

        {/* HEADER */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-3xl p-8 text-white shadow-xl">

          <div className="flex items-center gap-6">

            <div className="w-24 h-24 rounded-full bg-white/20 flex items-center justify-center text-4xl font-bold">
              {user?.name?.charAt(0).toUpperCase()}
            </div>

            <div>
              <h1 className="text-4xl font-bold">
                {user?.name}
              </h1>

              <p className="opacity-90 mt-2">
                Selamat datang di Sistem Pelaporan Masyarakat
              </p>

              <span className="inline-block mt-4 px-4 py-2 bg-white/20 rounded-xl capitalize">
                {user?.role}
              </span>
            </div>

          </div>

        </div>

        {/* INFO */}
        <div className="grid md:grid-cols-2 gap-6 mt-8">

          <div className="bg-white rounded-3xl shadow-lg p-6">

            <h2 className="text-xl font-bold mb-6">
              Informasi Akun
            </h2>

            <div className="space-y-5">

              <div>
                <p className="text-gray-500 mb-2">
                  Nama Lengkap
                </p>

                <div className="bg-slate-50 p-4 rounded-xl font-medium">
                  {user?.name}
                </div>
              </div>

              <div>
                <p className="text-gray-500 mb-2">
                  Email
                </p>

                <div className="bg-slate-50 p-4 rounded-xl font-medium">
                  {user?.email}
                </div>
              </div>

              <div>
                <p className="text-gray-500 mb-2">
                  Role
                </p>

                <div className="bg-slate-50 p-4 rounded-xl capitalize font-medium">
                  {user?.role}
                </div>
              </div>

            </div>

          </div>

          {/* STATISTIK */}
          <div className="bg-white rounded-3xl shadow-lg p-6">

            <h2 className="text-xl font-bold mb-6">
              Statistik Akun
            </h2>

            <div className="space-y-4">

              <div className="bg-blue-50 p-5 rounded-2xl">
                <p className="text-blue-600 font-medium">
                  Status Akun
                </p>

                <h3 className="text-2xl font-bold mt-2">
                  Aktif
                </h3>
              </div>

              <div className="bg-green-50 p-5 rounded-2xl">
                <p className="text-green-600 font-medium">
                  Hak Akses
                </p>

                <h3 className="text-2xl font-bold mt-2 capitalize">
                  {user?.role}
                </h3>
              </div>

              <div className="bg-purple-50 p-5 rounded-2xl">
                <p className="text-purple-600 font-medium">
                  Sistem
                </p>

                <h3 className="text-lg font-bold mt-2">
                  LaporAja
                </h3>
              </div>

            </div>

          </div>

        </div>

        {/* CARD BAWAH */}
        <div className="bg-white rounded-3xl shadow-lg p-6 mt-8">

          <h2 className="text-xl font-bold mb-4">
            Tentang Akun
          </h2>

          <p className="text-gray-600 leading-relaxed">
            Akun ini digunakan untuk membuat laporan,
            memantau status laporan, melihat tanggapan,
            dan berinteraksi melalui komentar pada sistem
            pelaporan masyarakat LaporAja.
          </p>

        </div>

      </div>
    </UserLayout>
  );
}