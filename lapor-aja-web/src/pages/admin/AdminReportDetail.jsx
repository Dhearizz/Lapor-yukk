import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../services/api";

export default function AdminReportDetail() {
  const { id } = useParams();

  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);
  const [replyTo, setReplyTo] = useState(null);

  useEffect(() => {
    loadData();
    loadComments();
  }, []);

  const loadData = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get(`/reports/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setReport(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const loadComments = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get(`/comments?reportId=${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setComments(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const updateStatus = async (status) => {
    try {
      const token = localStorage.getItem("token");

      await api.put(
        `/reports/${id}`,
        { status },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      loadData();
    } catch (err) {
      console.log(err);
    }
  };

  const sendComment = async () => {
    if (!comment.trim()) return;

    try {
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
    } catch (err) {
      console.log(err);
    }
  };

  const getStatusStyle = (status) => {
    const styles = {
      pending: "bg-yellow-100 text-yellow-700",
      approved: "bg-green-100 text-green-700",
      rejected: "bg-red-100 text-red-700",
      done: "bg-blue-100 text-blue-700",
    };

    return styles[status] || "bg-gray-100 text-gray-700";
  };

  if (loading) return <div>Loading report...</div>;
  if (!report) return <div>Report not found</div>;

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold">{report.title}</h1>
          <p className="text-sm text-gray-500 mt-1">Report ID: #{id}</p>
        </div>

        <span
          className={`px-4 py-1 rounded-full text-sm ${getStatusStyle(
            report.status
          )}`}
        >
          {report.status}
        </span>
      </div>

      {/* CONTENT */}
      <div className="grid md:grid-cols-2 gap-6">

        {/* IMAGE */}
        <div className="bg-white rounded-2xl overflow-hidden shadow">
          {report.image ? (
            <img
              src={`http://localhost:3000/uploads/${report.image}`}
              className="w-full h-80 object-cover"
            />
          ) : (
            <div className="h-80 flex items-center justify-center text-gray-400">
              No Image
            </div>
          )}
        </div>

        {/* INFO */}
        <div className="bg-white p-5 rounded-2xl shadow space-y-4">
          <div>
            <h3 className="text-sm text-gray-400">Description</h3>
            <p>{report.description}</p>
          </div>

          <div>
            <h3 className="text-sm text-gray-400">Created By</h3>
            <p>{report.user?.name || "Unknown"}</p>
          </div>

          <div>
            <h3 className="text-sm text-gray-400">Category</h3>
            <p>{report.category?.name || "-"}</p>
          </div>

          <div className="flex gap-3 pt-3 flex-wrap">
            <button onClick={() => updateStatus("approved")} className="px-4 py-2 bg-green-500 text-white rounded-xl">
              Approve
            </button>

            <button onClick={() => updateStatus("pending")} className="px-4 py-2 bg-yellow-500 text-white rounded-xl">
              Pending
            </button>

            <button onClick={() => updateStatus("done")} className="px-4 py-2 bg-blue-500 text-white rounded-xl">
              Done
            </button>

            <button onClick={() => updateStatus("rejected")} className="px-4 py-2 bg-red-500 text-white rounded-xl">
              Reject
            </button>
          </div>
        </div>
      </div>

      {/* COMMENTS */}
      <div className="bg-white p-5 rounded-2xl shadow">

        <h2 className="font-bold text-lg mb-4">Comments</h2>

        {/* INPUT */}
        <div className="flex gap-2 mb-3">
          <input
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder={replyTo ? "Write a reply..." : "Write a comment..."}
            className="flex-1 border p-2 rounded-xl"
          />

          <button onClick={sendComment} className="px-4 bg-blue-500 text-white rounded-xl">
            Send
          </button>
        </div>

        {replyTo && (
          <div className="text-sm text-blue-500 mb-4 flex justify-between">
            <span>Reply mode active</span>
            <button onClick={() => setReplyTo(null)} className="text-red-500">
              Cancel
            </button>
          </div>
        )}

        {/* COMMENT LIST */}
        <div className="space-y-5">

          {comments
            .filter((c) => !c.parentId)
            .map((c) => (
              <div key={c.id} className="border rounded-2xl p-4">

                {/* PARENT */}
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold">
                    {(c.User?.name || "U").charAt(0).toUpperCase()}
                  </div>

                  <div className="flex-1">
                    <div className="flex justify-between">
                      <div>
                        <p className="font-semibold">{c.User?.name || "User"}</p>
                        <p className="text-xs text-gray-400">
                          {new Date(c.createdAt).toLocaleString("id-ID")}
                        </p>
                      </div>
                    </div>

                    <p className="mt-2 text-gray-700">{c.comment}</p>

                    <button
                      onClick={() => setReplyTo(c.id)}
                      className="text-sm text-blue-500 mt-2"
                    >
                      Reply
                    </button>
                  </div>
                </div>

                {/* REPLIES */}
                <div className="mt-3 ml-10 space-y-2 border-l pl-4 border-gray-200">

                  {comments
                    .filter((r) => r.parentId === c.id)
                    .map((r) => (
                      <div key={r.id} className="flex gap-2">

                        <div className="w-7 h-7 rounded-full bg-gray-400 text-white flex items-center justify-center text-xs font-bold">
                          {(r.User?.name || "U").charAt(0).toUpperCase()}
                        </div>

                        <div className="bg-blue-50 border border-blue-100 rounded-xl px-3 py-2 flex-1">
                          <p className="text-xs font-semibold text-blue-700">
                            {r.User?.name}
                          </p>
                          <p className="text-sm">{r.comment}</p>
                        </div>

                      </div>
                    ))}

                </div>

              </div>
            ))}

        </div>

      </div>
    </div>
  );
}