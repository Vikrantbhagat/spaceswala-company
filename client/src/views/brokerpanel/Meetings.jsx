import React, { useState, useEffect } from "react";

const Meetings = () => {
  const [meetingsData, setMeetingsData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/meetings") // replace with your backend endpoint
      .then((res) => res.json())
      .then((data) => {
        setMeetingsData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch meetings:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-gray-600">Loading meetings...</p>;
  if (!meetingsData || meetingsData.length === 0)
    return <p className="text-gray-600">No meetings scheduled.</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {meetingsData.map((meeting) => (
        <div
          key={meeting._id || meeting.id}
          className="bg-white shadow rounded p-4 hover:shadow-lg transition"
        >
          <h3 className="font-bold text-lg mb-2">{meeting.title}</h3>
          <p><strong>Property:</strong> {meeting.propertyTitle}</p>
          <p><strong>Lead:</strong> {meeting.leadName}</p>
          <p><strong>Date & Time:</strong> {new Date(meeting.datetime).toLocaleString()}</p>
          <p><strong>Location:</strong> {meeting.location}</p>
          <p><strong>Notes:</strong> {meeting.notes}</p>
        </div>
      ))}
    </div>
  );
};

export default Meetings;
