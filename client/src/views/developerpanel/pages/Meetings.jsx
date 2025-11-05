import React, { useEffect, useState } from "react";
import API from "../../../Api/axiosConfig";
import TableView from "../components/TableView";

const Meetings = () => {
  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchMeetings(); }, []);

  const fetchMeetings = async () => {
    try {
      const res = await API.get("/meetings");
      setMeetings(res.data.data || res.data || []);
    } catch (err) { console.error("Meetings fetch:", err); } finally { setLoading(false); }
  };

  const columns = [
    { header: "#", accessor: (r) => r._id?.slice(-6) },
    { header: "Lead", accessor: (r) => r.leadId?.name || r.leadId || "—" },
    { header: "Property", accessor: (r) => r.propertyId?.name || r.propertyId || "—" },
    { header: "Date", accessor: (r) => new Date(r.meetingDate).toLocaleString() },
    { header: "Mode", accessor: "meetingMode" },
    { header: "Status", accessor: "status" },
  ];

  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">Meetings</h3>
      {loading ? <div className="text-gray-500">Loading...</div> : <TableView columns={columns} data={meetings} />}
    </div>
  );
};

export default Meetings;
