import React, { useEffect, useState } from "react";
import API from "../../../Api/axiosConfig";

const Notifications = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const res = await API.get("/developer/developernotifications");
      if (res.data.success && Array.isArray(res.data.data)) {
        setNotes(res.data.data);
        setError("");
      } else {
        setNotes([]);
        setError("No notifications available");
      }
    } catch (err) {
      console.error("Notifications fetch error:", err);
      setError("Failed to fetch notifications");
      setNotes([]);
    } finally {
      setLoading(false);
    }
  };

  const markRead = async (id) => {
    try {
      const res = await API.put(`/developer/developernotifications/${id}`);
      if (res.data.success) {
        setNotes((prev) =>
          prev.map((n) => (n._id === id ? { ...n, isRead: true } : n))
        );
      }
    } catch (err) {
      console.error("Mark read error:", err);
    }
  };

  const markAllRead = async () => {
    try {
      const unreadIds = notes.filter((n) => !n.isRead).map((n) => n._id);
      await Promise.all(unreadIds.map((id) => API.put(`/developer/developernotifications/${id}`)));
      setNotes((prev) => prev.map((n) => ({ ...n, isRead: true })));
    } catch (err) {
      console.error("Mark all read error:", err);
    }
  };

  if (loading)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <h3 className="text-2xl font-bold text-gray-800 mb-3">Developer Notifications</h3>
        <p className="text-gray-500 animate-pulse">Loading notifications...</p>
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <h3 className="text-2xl font-bold text-gray-800 mb-3">Developer Notifications</h3>
        <p className="text-red-500 text-lg">{error}</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-6 sm:p-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-3">
        <h3 className="text-3xl font-bold text-gray-800">Developer Notifications</h3>
        {notes.some((n) => !n.isRead) && (
          <button
            onClick={markAllRead}
            className="bg-indigo-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-700 transition-all font-semibold"
          >
            Mark All as Read
          </button>
        )}
      </div>

      {notes.length === 0 ? (
        <div className="text-gray-500 text-center mt-20 text-lg">
          No notifications found.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {notes.map((n) => {
            const developerName =
              n.developerId && typeof n.developerId === "object"
                ? n.developerId.name || "Unknown Developer"
                : n.developerId || "Unknown Developer";

            return (
              <div
                key={n._id}
                className={`relative p-5 bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 group transform hover:scale-105 ${
                  n.isRead ? "opacity-70" : "opacity-100"
                }`}
              >
                <div className="mb-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-semibold text-gray-800">{n.title || "No Title"}</h4>
                    {!n.isRead && (
                      <span className="text-xs bg-indigo-100 text-indigo-800 font-semibold px-2 py-1 rounded-full">
                        New
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-gray-600 mt-2">{n.message || "No Message"}</p>

                  <div className="mt-3 text-xs text-gray-400 flex justify-between">
                    <span>Developer: {developerName}</span>
                    <span>{new Date(n.createdAt).toLocaleString()}</span>
                  </div>
                </div>

                {!n.isRead && (
                  <button
                    onClick={() => markRead(n._id)}
                    className="mt-2 px-3 py-1 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-full transition-all duration-300"
                  >
                    Mark as Read
                  </button>
                )}

                {/* Optional subtle icon or accent */}
                <div className="absolute top-3 left-3">
                  <svg
                    className="w-5 h-5 text-indigo-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M2 5a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5z" />
                  </svg>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Notifications;
