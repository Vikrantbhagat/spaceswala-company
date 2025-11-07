// client/src/views/developerpanel/pages/Notifications.jsx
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
      console.log("Fetch notifications response:", res.data);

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

  if (loading) {
    return (
      <div className="min-h-screen p-6 bg-gray-50">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">Notifications</h2>
        <div className="text-gray-500">Loading notifications...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen p-6 bg-gray-50">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">Notifications</h2>
        <div className="text-red-500">{error}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Notifications</h2>

      {notes.length === 0 ? (
        <div className="text-gray-500">No notifications found.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {notes.map((n) => {
            // Safely get developer name
            const developerName =
              n.developerId && typeof n.developerId === "object"
                ? n.developerId.name || "Unknown Developer"
                : n.developerId || "Unknown Developer";

            return (
              <div
                key={n._id}
                className={`p-4 bg-white border rounded-xl shadow-sm flex flex-col justify-between transition hover:shadow-md ${
                  n.isRead ? "opacity-70" : ""
                }`}
              >
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {n.title || "No Title"}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {n.message || "No Message"}
                  </p>
                  <p className="text-xs text-gray-400 mt-2">
                    Developer: {developerName}
                  </p>
                  <p className="text-xs text-gray-400">
                    {new Date(n.createdAt).toLocaleString()}
                  </p>
                </div>

                {!n.isRead && (
                  <button
                    onClick={() => markRead(n._id)}
                    className="mt-3 text-indigo-600 font-medium text-sm hover:underline self-start"
                  >
                    Mark read
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Notifications;
