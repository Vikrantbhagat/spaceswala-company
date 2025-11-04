import React, { useEffect, useState } from "react";
import API from "../../../Api/axiosConfig";
import TableView from "../components/TableView";

const Payments = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchPayments(); }, []);

  const fetchPayments = async () => {
    try {
      const res = await API.get("/payments");
      setPayments(res.data.data || res.data || []);
    } catch (err) { console.error("Payments fetch:", err); } finally { setLoading(false); }
  };

  const columns = [
    { header: "Txn ID", accessor: "transactionId" },
    { header: "Booking", accessor: (r) => r.bookingId?._id || r.bookingId || "—" },
    { header: "Amount", accessor: (r) => `₹ ${r.amount}` },
    { header: "Method", accessor: "paymentMethod" },
    { header: "Date", accessor: (r) => new Date(r.paymentDate).toLocaleDateString() },
    { header: "Status", accessor: "status" },
  ];

  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">Payments</h3>
      {loading ? <div className="text-gray-500">Loading...</div> : <TableView columns={columns} data={payments} />}
    </div>
  );
};

export default Payments;
