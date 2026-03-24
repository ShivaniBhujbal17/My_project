import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "react-bootstrap-icons";
import { useNavigate } from "react-router-dom";

function EventCard() {
  const navigate = useNavigate();

  // ✅ Static Data
  const events = [
    {
      type: "Birthday",
      name: "Rahul Sharma",
      date: new Date(2026, 2, 20),
    },
    {
      type: "Anniversary",
      name: "Company Foundation Day",
      date: new Date(2026, 2, 25),
    },
    {
      type: "Birthday",
      name: "Priya Patil",
      date: new Date(2026, 2, 28),
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const currentEvent = events[currentIndex];

  return (
    <div
      className="card shadow-sm h-100 border-0"
      style={{ borderRadius: "10px" }}
    >
      {/* Header */}
      <div
        className="card-header d-flex justify-content-between align-items-center"
        style={{ backgroundColor: "#fff", borderRadius: "12px 12px 0 0" }}
      >
        <button
          className="btn btn-link p-0"
          style={{ color: "#3A5FBE", fontSize: "20px" }}
          onClick={() =>
            setCurrentIndex((prev) =>
              prev === 0 ? events.length - 1 : prev - 1
            )
          }
        >
          <ChevronLeft size={20} />
        </button>

        <span
          className="fw-semibold"
          style={{ color: "#3A5FBE", fontSize: "20px" }}
        >
          Upcoming Events
        </span>

        <button
          className="btn btn-link p-0"
          style={{ color: "#3A5FBE" }}
          onClick={() =>
            setCurrentIndex((prev) =>
              prev === events.length - 1 ? 0 : prev + 1
            )
          }
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Body */}
      <div className="card-body text-center" style={{ color: "#3A5FBE" }}>
        {currentEvent.type === "Birthday" ? (
          <i className="bi bi-cake fs-2"></i>
        ) : (
          <i className="bi bi-building fs-2"></i>
        )}

        <p className="mb-0 fw-semibold mt-2">
          {currentEvent.type} - {currentEvent.name}
        </p>

        <small className="text-muted">
          {currentEvent.date.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            weekday: "short",
            year: "numeric",
          })}
        </small>

        {/* Button */}
        <div className="mt-3">
          <button
            className="btn btn-sm custom-outline-btn"
            onClick={() => navigate("/dashboard/events")}
          >
            View All Events
          </button>
        </div>
      </div>

      {/* Button Style */}
      <style>
        {`
          .custom-outline-btn {
            color: #3A5FBE;
            border-color: #3A5FBE;
            background-color: transparent;
            transition: 0.3s;
          }
          .custom-outline-btn:hover {
            color: #fff !important;
            background-color: #3A5FBE !important;
          }
        `}
      </style>
    </div>
  );
}

export default EventCard;