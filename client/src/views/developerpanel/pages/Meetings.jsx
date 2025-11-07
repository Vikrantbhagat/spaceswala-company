import React, { useEffect, useState } from "react";
import API from "../../../Api/axiosConfig"; // make sure this has baseURL = "http://localhost:5000/api"
import TableView from "../components/TableView";

const Meetings = () => {
  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchMeetings();
  }, []);

  const fetchMeetings = async () => {
    try {
      // ✅ Fetch all meetings from backend
      const res = await API.get("/developer/developermeetings");
      setMeetings(res.data.data || []);
    } catch (err) {
      console.error("Error fetching meetings:", err);
      setError("Failed to load meetings from backend");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Table columns
  const columns = [
    { header: "#", accessor: (r) => r._id?.slice(-6) },
    { header: "Lead", accessor: (r) => r.leadId?.name || "—" },
    { header: "Property", accessor: (r) => r.propertyId?.name || "—" },
    { header: "Date", accessor: (r) => new Date(r.meetingDate).toLocaleString() },
    { header: "Mode", accessor: "meetingMode" },
    {
      header: "Status",
      accessor: (r) => {
        const statusColors = {
          Scheduled: "bg-yellow-200 text-yellow-800",
          Completed: "bg-green-200 text-green-800",
          Cancelled: "bg-red-200 text-red-800",
        };
        return (
          <span
            className={`px-3 py-1 rounded-full text-sm font-medium ${
              statusColors[r.status] || "bg-gray-200 text-gray-800"
            }`}
          >
            {r.status}
          </span>
        );
      },
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Developer Meetings</h2>

      <div className="bg-white p-6 rounded-xl shadow-md overflow-x-auto">
        {loading ? (
          <div className="text-gray-500 text-center">Loading meetings...</div>
        ) : error ? (
          <div className="text-red-500 text-center">{error}</div>
        ) : meetings.length === 0 ? (
          <div className="text-gray-500 text-center">No meetings found.</div>
        ) : (
          <TableView columns={columns} data={meetings} />
        )}
      </div>
    </div>
  );
};

export default Meetings;
