import { useNavigate } from "react-router-dom";

export default function Settings() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <div className="p-6">

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Settings
        </h1>

        <p className="text-gray-500 mt-1">
          Manage your super admin account
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow p-6">

          <h2 className="text-xl font-semibold mb-5">
            Account Information
          </h2>

          <div className="space-y-4">

            <div>
              <p className="text-sm text-gray-500">
                Name
              </p>

              <p className="font-semibold text-lg">
                {user?.name}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Email
              </p>

              <p className="font-semibold text-lg">
                {user?.email}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Role
              </p>

              <span className="inline-block px-3 py-1 rounded-full bg-purple-100 text-purple-700 font-semibold text-sm">
                {user?.role}
              </span>
            </div>

          </div>

        </div>

        {/* System Card */}
        <div className="bg-white rounded-2xl shadow p-6">

          <h2 className="text-xl font-semibold mb-5">
            System Settings
          </h2>

          <div className="space-y-4">

            <div className="border rounded-xl p-4">
              <h3 className="font-semibold">
                Version
              </h3>

              <p className="text-gray-500 text-sm">
                LaporAja v1.0
              </p>
            </div>

            <div className="border rounded-xl p-4">
              <h3 className="font-semibold">
                Access Level
              </h3>

              <p className="text-gray-500 text-sm">
                Full System Control
              </p>
            </div>

            <button
              onClick={handleLogout}
              className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-semibold transition"
            >
              Logout
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}