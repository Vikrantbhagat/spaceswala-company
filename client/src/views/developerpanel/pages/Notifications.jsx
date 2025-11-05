import React, { useEffect, useState } from "react";
import API from "../../../Api/axiosConfig";

const Notifications = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchNotes(); }, []);

  const fetchNotes = async () => {
    try {
      const res = await API.get("/notifications");
      setNotes(res.data.data || res.data || []);
    } catch (err) { console.error("Notifications fetch:", err); } finally { setLoading(false); }
  };

  const markRead = async (id) => {
    try {
      await API.put(`/notifications/${id}`, { isRead: true });
      setNotes((prev) => prev.map(n => n._id === id ? {...n, isRead: true} : n));
    } catch (err) { console.error("Mark read:", err); }
  };

  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">Notifications</h3>
      {loading ? <div className="text-gray-500">Loading...</div> : (
        <div className="space-y-3">
          {notes.map(n => (
            <div key={n._id} className={`p-4 bg-white border rounded-lg flex justify-between ${n.isRead ? "opacity-70" : ""}`}>
              <div>
                <div className="font-medium">{n.title}</div>
                <div className="text-sm text-gray-500">{n.message}</div>
                <div className="text-xs text-gray-400 mt-1">{new Date(n.createdAt).toLocaleString()}</div>
              </div>
              {!n.isRead && <button className="text-sm text-indigo-600" onClick={() => markRead(n._id)}>Mark read</button>}
            </div>
          ))}
          {notes.length === 0 && <div className="text-gray-500">No notifications</div>}
        </div>
      )}
    </div>
  );
};

export default Notifications;
