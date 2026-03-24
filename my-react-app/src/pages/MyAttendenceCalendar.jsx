import React, { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "../pages/MyAttendenceCalendar.css";

function MyAttendanceCalendar() {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // 🔹 Dummy static attendance map
  const attendanceMap = {
    "2026-03-01": "present",
    "2026-03-02": "present",
    "2026-03-03": "halfday",
    "2026-03-04": "leave",
    "2026-03-05": "present",
    "2026-03-06": "leave",
    "2026-03-07": "holiday",
    "2026-03-08": "present",
  };

  const formatDate = (date) => date.toISOString().slice(0, 10);

  // 🎨 Tile Color Logic
  const tileClassName = ({ date, view }) => {
    if (view !== "month") return "";

    const key = formatDate(date);
    const today = new Date();

    if (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth()
    ) {
      return "today-day";
    }

    switch (attendanceMap[key]) {
      case "present":
        return "present-day";
      case "leave":
        return "leave-day";
      case "halfday":
        return "halfday-day";
      case "holiday":
        return "holiday-day";
      default:
        return "";
    }
  };

  // Tooltip content (simple static)
  const tileContent = ({ date, view }) => {
    if (view !== "month") return null;

    const key = formatDate(date);

    return (
      <span
        title={
          attendanceMap[key]
            ? attendanceMap[key].toUpperCase()
            : "No record"
        }
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
        }}
      />
    );
  };

  return (
    <div
      className="card shadow-sm mt-2 border-0"
      style={{ borderRadius: "12px", width: "100%" }}
    >
      <h4
        className="text-center mt-3 mb-2"
        style={{ color: "#3A5FBE", fontSize: "25px" }}
      >
        Attendance Calendar
      </h4>

      <div className="calendar-container">
        <Calendar
          tileClassName={tileClassName}
          tileContent={tileContent}
          onActiveStartDateChange={({ activeStartDate }) =>
            setCurrentMonth(activeStartDate)
          }
        />
      </div>

      {/* Legend */}
      <div className="legend-container  mt-3" >
        <span>
          <span className="legend-box present"></span> Present
        </span>
        <span>
          <span className="legend-box leave"></span> Leave
        </span>
        <span>
          <span className="legend-box holiday"></span> Holidays
        </span>
        <span>
          <span className="legend-box halfday"></span> Half Day
        </span>
        <span>
          <span className="legend-box today"></span> Today
        </span>
      </div>
    </div>
  );
}

export default MyAttendanceCalendar;