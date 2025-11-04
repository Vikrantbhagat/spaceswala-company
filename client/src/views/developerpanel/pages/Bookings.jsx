// client/src/views/developerpanel/pages/Bookings.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Example: Replace with actual logged-in developer ID from context or auth
  const developerId = "6727a7b3d1e8b45a3f51c8c0";

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/developer/bookings/developer/${developerId}`
        );
        setBookings(res.data);
      } catch (err) {
        console.error("Error fetching bookings:", err);
        setError("Failed to load bookings");
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  if (loading)
    return <div className="text-center text-gray-400 mt-10">Loading bookings...</div>;
  if (error)
    return <div className="text-center text-red-600 mt-10">{error}</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-blue-400">Developer Bookings</h1>

        {bookings.length === 0 ? (
          <div className="text-gray-400 text-center">No bookings found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full bg-gray-800 rounded-2xl overflow-hidden shadow-lg">
              <thead>
                <tr className="bg-gray-700 text-left text-gray-300 uppercase text-sm">
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3 px-4">Property</th>
                  <th className="py-3 px-4">Amount</th>
                  <th className="py-3 px-4">Payment</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Date</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr
                    key={b._id}
                    className="border-b border-gray-700 hover:bg-gray-700/50 transition-all"
                  >
                    <td className="py-3 px-4">
                      <p className="font-semibold">{b.customerName}</p>
                      <p className="text-gray-400 text-sm">{b.customerEmail}</p>
                    </td>
                    <td className="py-3 px-4">
                      {b.propertyId?.title || "N/A"}
                    </td>
                    <td className="py-3 px-4">${b.amount}</td>
                    <td
                      className={`py-3 px-4 font-semibold ${
                        b.paymentStatus === "Completed"
                          ? "text-green-400"
                          : b.paymentStatus === "Failed"
                          ? "text-red-400"
                          : "text-yellow-400"
                      }`}
                    >
                      {b.paymentStatus}
                    </td>
                    <td
                      className={`py-3 px-4 ${
                        b.bookingStatus === "Confirmed"
                          ? "text-green-400"
                          : b.bookingStatus === "Cancelled"
                          ? "text-red-400"
                          : "text-yellow-400"
                      }`}
                    >
                      {b.bookingStatus}
                    </td>
                    <td className="py-3 px-4 text-gray-400 text-sm">
                      {new Date(b.bookingDate).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Bookings;
