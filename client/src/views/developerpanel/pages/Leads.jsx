import React, { useEffect, useState } from "react";
import API from "../../../Api/axiosConfig";
import TableView from "../components/TableView";

const Leads = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchLeads(); }, []);

  const fetchLeads = async () => {
    try {
      const res = await API.get("/leads");
      setLeads(res.data.data || res.data || []);
    } catch (err) {
      console.error("Leads fetch:", err);
    } finally { setLoading(false); }
  };

  const columns = [
    { header: "#", accessor: (r) => r._id?.slice(-6) },
    { header: "Name", accessor: "name" },
    { header: "Email", accessor: "email" },
    { header: "Phone", accessor: "phone" },
    { header: "Property", accessor: (r) => r.propertyId?.name || r.propertyId || "—" },
    { header: "Status", accessor: "status" },
  ];

  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">Leads</h3>
      {loading ? <div className="text-gray-500">Loading...</div> : <TableView columns={columns} data={leads} />}
    </div>
  );
};

export default Leads;
