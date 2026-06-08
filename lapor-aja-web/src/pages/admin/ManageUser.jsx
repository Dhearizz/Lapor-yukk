import { useEffect, useState } from "react";
import api from "../../services/api";

export default function ManageUser() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const res = await api.get("/users");
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const normalUsers = users.filter(
    (u) => u.role === "user"
  );

  const totalUsers = normalUsers.length;

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Manage Users
        </h1>

        <p className="text-gray-500 mt-1">
          Monitor all registered users
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
        <div className="bg-white rounded-2xl shadow p-6">
          <p className="text-gray-500 text-sm">
            Total Users
          </p>

          <h2 className="text-4xl font-bold text-blue-600 mt-2">
            {totalUsers}
          </h2>
        </div>

        <div className="bg-white rounded-2xl shadow p-6">
          <p className="text-gray-500 text-sm">
            Active Users
          </p>

          <h2 className="text-4xl font-bold text-green-600 mt-2">
            {totalUsers}
          </h2>
        </div>

        <div className="bg-white rounded-2xl shadow p-6">
          <p className="text-gray-500 text-sm">
            Registered Accounts
          </p>

          <h2 className="text-4xl font-bold text-purple-600 mt-2">
            {totalUsers}
          </h2>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <div className="px-6 py-4 border-b">
          <h2 className="text-lg font-semibold">
            User List
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left">
                  User
                </th>

                <th className="px-6 py-4 text-left">
                  Email
                </th>
              </tr>
            </thead>

            <tbody>
              {normalUsers.map((user) => (
                <tr
                  key={user.id}
                  className="border-t hover:bg-gray-50 transition"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg">
                        {user.name
                          ?.charAt(0)
                          .toUpperCase()}
                      </div>

                      <div>
                        <p className="font-medium text-gray-800">
                          {user.name}
                        </p>

                        <p className="text-xs text-gray-500">
                          ID #{user.id}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4 text-gray-600">
                    {user.email}
                  </td>
                </tr>
              ))}

              {normalUsers.length === 0 && (
                <tr>
                  <td
                    colSpan="2"
                    className="text-center py-10 text-gray-500"
                  >
                    No users found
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