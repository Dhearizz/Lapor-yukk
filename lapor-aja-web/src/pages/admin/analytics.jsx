import { useEffect, useState } from "react";
import api from "../../services/api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Analytics() {
  const [reports, setReports] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [reportRes, userRes] = await Promise.all([
        api.get("/reports"),
        api.get("/users"),
      ]);

      setReports(reportRes.data);
      setUsers(userRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  const totalReports = reports.length;

  const pendingReports = reports.filter(
    (r) => r.status === "pending"
  ).length;

  const approvedReports = reports.filter(
    (r) => r.status === "approved"
  ).length;

  const rejectedReports = reports.filter(
    (r) => r.status === "rejected"
  ).length;

  const doneReports = reports.filter(
  (r) => r.status === "done"
).length;

  const chartData = [
    {
        name: "Pending",
        total: pendingReports,
    },
    {
        name: "Approved",
        total: approvedReports,
    },
    {
        name: "Done",
        total: doneReports,
    },
    {
        name: "Rejected",
        total: rejectedReports,
    },
];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">
          Analytics Dashboard
        </h1>
        <p className="text-gray-500">
          Overview of reports and users
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-5 mb-6">
        <div className="bg-white p-5 rounded-2xl shadow">
          <p className="text-gray-500 text-sm">
            Total Reports
          </p>
          <h2 className="text-3xl font-bold">
            {totalReports}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow">
          <p className="text-gray-500 text-sm">
            Pending
          </p>
          <h2 className="text-3xl font-bold text-yellow-500">
            {pendingReports}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow">
          <p className="text-gray-500 text-sm">
            Approved
          </p>
          <h2 className="text-3xl font-bold text-green-600">
            {approvedReports}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow">
          <p className="text-gray-500 text-sm">
            Rejected
          </p>
          <h2 className="text-3xl font-bold text-red-500">
            {rejectedReports}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow">
          <p className="text-gray-500 text-sm">
            Total Users
          </p>
          <h2 className="text-3xl font-bold text-blue-600">
            {users.length}
          </h2>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-lg font-semibold mb-4">
        Report Status Overview
        </h2>

        <ResponsiveContainer
        width="100%"
        height={300}
        >
        <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="total" radius={[8, 8, 0, 0]} />
        </BarChart>
        </ResponsiveContainer>
    </div>

    <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-lg font-semibold mb-4">
        System Summary
        </h2>

        <div className="space-y-5">
        <div>
            <p className="text-sm text-gray-500">
            Completion Rate
            </p>

            <div className="w-full bg-gray-200 rounded-full h-4 mt-2">
            <div
                className="bg-green-500 h-4 rounded-full"
                style={{
                width: `${
                    totalReports
                    ? Math.round(
                        ((approvedReports +
                            doneReports) /
                            totalReports) *
                            100
                        )
                    : 0
                }%`,
                }}
            />
            </div>

            <p className="mt-2 font-semibold">
            {totalReports
                ? Math.round(
                    ((approvedReports +
                    doneReports) /
                    totalReports) *
                    100
                )
                : 0}
            % Completed
            </p>
        </div>

        <div className="border-t pt-4">
            <p className="text-sm text-gray-500">
            Most Reports Status
            </p>

            <p className="text-xl font-bold mt-1">
            {pendingReports >= approvedReports &&
            pendingReports >= doneReports &&
            pendingReports >= rejectedReports
                ? "Pending"
                : approvedReports >= doneReports &&
                approvedReports >= rejectedReports
                ? "Approved"
                : doneReports >= rejectedReports
                ? "Done"
                : "Rejected"}
            </p>
        </div>

        <div className="border-t pt-4">
            <p className="text-sm text-gray-500">
            Total Records
            </p>

            <p className="text-xl font-bold mt-1">
            {totalReports + users.length}
            </p>
        </div>
        </div>
    </div>
      </div>

      {/* Recent Reports */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <div className="p-5 border-b">
          <h2 className="text-lg font-semibold">
            Recent Reports
          </h2>
        </div>

        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-4 text-left">
                Title
              </th>
              <th className="p-4 text-left">
                Category
              </th>
              <th className="p-4 text-center">
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {reports.slice(0, 5).map((report) => (
              <tr
                key={report.id}
                className="border-t hover:bg-gray-50"
              >
                <td className="p-4">
                  {report.title}
                </td>

                <td className="p-4">
                  {report.Category?.name}
                </td>

                <td className="p-4 text-center">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      report.status === "approved"
                        ? "bg-green-100 text-green-700"
                        : report.status === "rejected"
                        ? "bg-red-100 text-red-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {report.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}