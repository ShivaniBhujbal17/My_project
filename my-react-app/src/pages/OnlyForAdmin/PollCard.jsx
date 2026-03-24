import React from "react";

function PollCard() {

  const poll = {
    question: "What feature should we add next in the system?",
    description:
      "Select the feature you would like to see next. Your feedback helps us improve the system.",
    options: [
      { text: "Attendance Dashboard", votes: 12 },
      { text: "Leave Management", votes: 8 },
     
    ]
  };

  return (
    <div className="card shadow-sm h-100 border-0" style={{ borderRadius: "12px" }}>
      
      {/* HEADER */}
      <div
        className="card-header d-flex justify-content-between align-items-center"
        style={{
          background: "#fff",
          borderRadius: "12px 12px 0 0",
          borderBottom: "1px solid #f1f1f1"
        }}
      >
        <h6 className="mb-0 fw-semibold" style={{ color: "#3A5FBE" }}>
          Active Polls
        </h6>

        <div className="d-flex gap-2">
          <button className="btn btn-sm custom-outline-btn">Create Poll</button>
          <button className="btn btn-sm custom-outline-btn">View All</button>
        </div>
      </div>

      {/* BODY */}
      <div className="card-body">

        {/* Question */}
        <p className="fw-semibold mb-3" style={{ fontSize: "15px" }}>
          {poll.question}
        </p>

        {/* OPTIONS */}
        {poll.options.map((opt, idx) => (
          <div
            key={idx}
            className="d-flex justify-content-between align-items-center mb-2 p-2"
            style={{
              borderRadius: "8px",
              background: "#f8faff"
            }}
          >
            <label className="d-flex align-items-center w-100">
              <input type="radio" name="poll" className="me-2" />
              <span>{opt.text}</span>
            </label>

            <span
              className="badge"
              style={{
                background: "#e9ecef",
                color: "#333",
                minWidth: "55px"
              }}
            >
              {opt.votes} votes
            </span>
          </div>
        ))}

        {/* DESCRIPTION */}
        <p className="text-muted mt-3" style={{ fontSize: "13px" }}>
          {poll.description}
        </p>

        {/* ACTION BUTTONS */}
        <div className="d-flex justify-content-end gap-2 mt-3">
          <button className="btn btn-sm custom-outline-btn">Edit</button>
          <button className="btn btn-sm btn-outline-danger">Delete</button>
        </div>

      </div>
    </div>
  );
}

export default PollCard;