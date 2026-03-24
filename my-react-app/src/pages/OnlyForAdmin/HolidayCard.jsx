import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "react-bootstrap-icons";
import { useNavigate } from "react-router-dom";

function HolidayCard() {
  const navigate = useNavigate();

  // ✅ Static Holidays Data
  const holidays = [
    {
      name: "Holi",
      date: new Date(2026, 2, 14),
    },
    {
      name: "Gudi Padwa",
      date: new Date(2026, 2, 19),
    },
    {
      name: "Ram Navami",
      date: new Date(2026, 2, 27),
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const holiday = holidays[currentIndex];

  // Navigation Functions
  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? holidays.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === holidays.length - 1 ? 0 : prev + 1
    );
  };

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
          style={{ color: "#3A5FBE" }}
          onClick={handlePrev}
        >
          <ChevronLeft size={20} />
        </button>

        <span
          className="fw-semibold"
          style={{ color: "#3A5FBE", fontSize: "20px" }}
        >
          Upcoming Holidays
        </span>

        <button
          className="btn btn-link p-0"
          style={{ color: "#3A5FBE" }}
          onClick={handleNext}
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Body */}
      <div className="card-body text-center">
        <i className="bi bi-calendar3 fs-2" style={{ color: "#3A5FBE" }}></i>

        <p className="mb-0 fw-semibold" style={{ color: "#3A5FBE" }}>
          {holiday.name}
        </p>

        <small className="text-muted">
          {holiday.date.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            weekday: "short",
          })}
        </small>

        {/* Button */}
        <div className="mt-3">
          <button
            className="btn btn-sm custom-outline-btn"
            onClick={() => navigate("/dashboard/holidays")}
          >
            View All Holidays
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

export default HolidayCard;