import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import UserLayout from "../../layouts/UserLayout";
import api from "../../services/api";

export default function ReportDetail() {
  const { id } = useParams();

  const [report, setReport] = useState(null);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);
  const [replyTo, setReplyTo] = useState(null);

  const loadReport = async () => {
    const token = localStorage.getItem("token");

    const res = await api.get(`/reports/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setReport(res.data);
  };

  const loadComments = async () => {
    const token = localStorage.getItem("token");

    const res = await api.get(`/comments?reportId=${id}`, {
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

console.log("DATA KOMENTAR:", res.data);

setComments(res.data);
  };

  const loadData = async () => {
    await loadReport();
    await loadComments();
  };

  useEffect(() => {
    loadData();
  }, []);

  const sendComment = async () => {
    if (!comment.trim()) return;

    const token = localStorage.getItem("token");

    await api.post(
      "/comments",
      {
        comment,
        reportId: id,
        parentId: replyTo,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setComment("");
    setReplyTo(null);

    loadComments();
  };

  if (!report) {
    return (
      <UserLayout>
        <div>Loading...</div>
      </UserLayout>
    );
  }


  return (
    <UserLayout>
      <div className="max-w-3xl mx-auto space-y-6">

        {/* REPORT CARD (GLASS STYLE) */}
        <div className="bg-white/80 backdrop-blur shadow-xl rounded-3xl overflow-hidden border border-gray-100">

          {report.image && (
            <img
              src={`http://localhost:3000/uploads/${report.image}`}
              className="w-full h-72 object-cover"
            />
          )}

          <div className="p-6">

            <div className="flex justify-between items-start">

              <div>
                <h1 className="text-2xl font-bold text-gray-800">
                  {report.title}
                </h1>

                <p className="text-xs text-gray-400 mt-1">
                  {new Date(report.createdAt).toLocaleDateString("id-ID")}
                </p>
              </div>

              <span
                className={`text-xs px-3 py-1 rounded-full font-medium
                ${
                  report.status === "approved"
                    ? "bg-green-100 text-green-700"
                    : report.status === "rejected"
                    ? "bg-red-100 text-red-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {report.status}
              </span>

            </div>

            <p className="text-gray-600 mt-4 leading-relaxed">
              {report.description}
            </p>

            {report.Category && (
              <div className="mt-4">
                <span className="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded-full">
                  {report.Category.name}
                </span>
              </div>
            )}

          </div>
        </div>

        {/* COMMENT SECTION */}
        <div className="bg-white rounded-3xl shadow-xl p-5">

          <h2 className="text-lg font-bold mb-4">
            💬 Diskusi
          </h2>

          {/* INPUT */}
          <div className="flex gap-2 mb-4">

            <input
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder={
                replyTo ? "Tulis balasan..." : "Tulis komentar..."
              }
              className="flex-1 bg-gray-100 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <button
              onClick={sendComment}
              className="bg-blue-500 hover:bg-blue-600 text-white px-5 rounded-2xl text-sm transition"
            >
              Kirim
            </button>

          </div>

          {replyTo && (
            <div className="text-xs text-blue-500 mb-3 flex justify-between">
              <span>↳ Membalas komentar</span>
              <button
                onClick={() => setReplyTo(null)}
                className="text-red-400"
              >
                batal
              </button>
            </div>
          )}

          {/* COMMENTS (CHAT STYLE) */}
          <div className="space-y-4">

            {comments.length === 0 ? (
              <p className="text-gray-400 text-sm">
                Belum ada diskusi
              </p>
            ) : (
              comments
                .filter((c) => !c.parentId)
                .map((c, i) => (
                  <div key={c.id} className="space-y-2">

                    {/* LEFT MESSAGE */}
                    <div className="flex">
                      <div className="flex gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold shrink-0">
                          {(c.User?.name || "U")
                            .charAt(0)
                            .toUpperCase()}
                        </div>

                        <div className="bg-gray-100 px-4 py-3 rounded-2xl max-w-[80%]">

                          <div className="flex items-center gap-2">

                            <p className="text-sm font-semibold text-gray-700">
                              {c.User?.name || "User"}
                            </p>

                            <span className="text-xs text-gray-400">
                              {new Date(c.createdAt).toLocaleString("id-ID")}
                            </span>

                          </div>

                          <p className="text-sm text-gray-700 mt-2">
                            {c.comment}
                          </p>

                          <button
                            onClick={() => setReplyTo(c.id)}
                            className="text-xs text-blue-500 mt-2"
                          >
                            Balas
                          </button>

                        </div>

                      </div>
                    </div>

                    {/* REPLY (INDENTED) */}
                    <div className="ml-10 space-y-2">

                      {comments
                        .filter((r) => r.parentId === c.id)
                        .map((r) => (
                          <div
                            key={r.id}
                            className="bg-blue-50 px-4 py-2 rounded-2xl w-fit"
                          >
                            <p className="text-xs font-semibold text-blue-700">
                              {r.User?.name || "User"}
                            </p>

                            <p className="text-sm text-blue-900">
                              {r.comment}
                            </p>
                          </div>
                        ))}

                    </div>

                  </div>
                ))
            )}

          </div>

        </div>

      </div>
    </UserLayout>
  );
}