import { useEffect, useState } from "react";
import api from "../../services/api";

export default function ManageAdmin() {
  const [admins, setAdmins] = useState([]);

  const fetchAdmins = async () => {
    try {
      const res = await api.get("/users");

      const adminOnly = res.data.filter(
        (user) => user.role === "admin"
      );

      setAdmins(adminOnly);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  const totalAdmins = admins.length;

  return (
    <div className="p-6">

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Manage Admin
        </h1>

        <p className="text-gray-500 mt-1">
          Monitor all administrator accounts
        </p>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">

        <div className="px-6 py-4 border-b">
          <h2 className="text-lg font-semibold">
            Admin List
          </h2>
        </div>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left">
                  Admin
                </th>

                <th className="px-6 py-4 text-left">
                  Email
                </th>
              </tr>
            </thead>

            <tbody>
              {admins.map((admin) => (
                <tr
                  key={admin.id}
                  className="border-t hover:bg-gray-50 transition"
                >
                  <td className="px-6 py-4">

                    <div className="flex items-center gap-3">

                      <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg">
                        {admin.name
                          ?.charAt(0)
                          .toUpperCase()}
                      </div>

                      <div>
                        <p className="font-medium text-gray-800">
                          {admin.name}
                        </p>

                        <p className="text-xs text-gray-500">
                          ID #{admin.id}
                        </p>
                      </div>

                    </div>

                  </td>

                  <td className="px-6 py-4 text-gray-600">
                    {admin.email}
                  </td>
                </tr>
              ))}

              {admins.length === 0 && (
                <tr>
                  <td
                    colSpan="2"
                    className="text-center py-10 text-gray-500"
                  >
                    No admin found
                  </td>
                </tr>
              )}
            </tbody>

          </table>

        </div>
      </div>

    </div>
  );
}