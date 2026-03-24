import React, { useState } from "react";

function QuickApplyLeave() {
  const REASON_MAX_LENGTH = 300;

  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    leaveType: "SL",
    date: "",
  });

  const [form, setForm] = useState({
    leaveType: "SL",
    dateFrom: "2026-03-20",
    dateTo: "2026-03-22",
    reason: "Family function",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="card shadow-sm h-100 border-0">
      <h4 className="ms-4 mt-3" style={{ color: "#3A5FBE", fontSize: "25px" }}>
        Apply for Leave
      </h4>

      <hr style={{ width: "100%", margin: "5px 0", opacity: "0.2" }} />

      <div className="ms-4">

        {/* Leave Type */}
        <div className="mb-2" style={{ marginRight: "25px", marginTop: "15px" }}>
          <label style={{ marginBottom: "10px" }}>Leave Type</label>
          <select
            className="form-select"
            value={formData.leaveType}
            onChange={handleChange}
          >
            <option value="SL">Sick Leave</option>
            <option value="CL">Casual Leave</option>
            <option value="LWP">LWP</option>
          </select>
        </div>

        {/* Date */}
        <div className="mb-2" style={{ marginRight: "25px" }}>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="form-control"
          />
        </div>

        {/* Button */}
        <button
          className="btn btn-sm custom-outline-btn mb-2"
          style={{
            color: "#3A5FBE",
            borderColor: "#3A5FBE",
            float: "right",
            marginRight: "25px",
            marginTop: "10px",
          }}
          onClick={() => setShowModal(true)}
        >
          Apply
        </button>
      </div>

      {/* Modal */}
      {showModal && (
        <div
          className="modal d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div
            className="modal-dialog"
            style={{ maxWidth: "600px", marginTop: "50px" }}
          >
            <div className="modal-content">

              {/* Header */}
              <div
                className="modal-header text-white"
                style={{ backgroundColor: "#3A5FBE" }}
              >
                <h5 className="modal-title">Apply Leave</h5>
                <button
                  className="btn-close btn-close-white"
                  onClick={() => setShowModal(false)}
                />
              </div>

              {/* Body */}
              <div className="modal-body">

                {/* Leave Type */}
                <div className="mb-3 d-flex align-items-center">
                  <label style={{ width: "100px" }}>Leave Type:</label>

                  <div className="d-flex gap-4">
                    <div className="form-check">
                      <input type="radio" checked readOnly />
                      <label className="ms-2">Sick</label>
                    </div>
                    <div className="form-check">
                      <input type="radio" readOnly />
                      <label className="ms-2">Casual</label>
                    </div>
                    <div className="form-check">
                      <input type="radio" readOnly />
                      <label className="ms-2">LWP</label>
                    </div>
                  </div>
                </div>

                {/* Dates */}
                <div className="mb-3 d-flex align-items-center">
                  <label style={{ width: "100px" }}>Dates:</label>

                  <div className="row w-100">
                    <div className="col-md-4">
                      <label style={{ fontSize: "12px" }}>From</label>
                      <input
                        type="date"
                        className="form-control"
                        value={form.dateFrom}
                        readOnly
                      />
                    </div>

                    <div className="col-md-4">
                      <label style={{ fontSize: "12px" }}>To</label>
                      <input
                        type="date"
                        className="form-control"
                        value={form.dateTo}
                        readOnly
                      />
                    </div>

                    <div className="col-md-4">
                      <label style={{ fontSize: "12px" }}>Days</label>
                      <input
                        type="text"
                        className="form-control"
                        value="3"
                        readOnly
                      />
                    </div>
                  </div>
                </div>

                {/* Apply To */}
                <div className="mb-3 d-flex align-items-center">
                  <label style={{ width: "100px" }}>Apply To:</label>
                  <input
                    type="text"
                    className="form-control"
                    value="Manager (John Doe)"
                    readOnly
                  />
                </div>

                {/* Reason */}
                <div className="mb-3">
                  <div className="d-flex align-items-center">
                    <label style={{ width: "100px" }}>Reason:</label>
                    <textarea
                      className="form-control"
                      value={form.reason}
                      maxLength={REASON_MAX_LENGTH}
                      readOnly
                    />
                  </div>

                  <div className="text-end" style={{ fontSize: "12px" }}>
                    {form.reason.length}/{REASON_MAX_LENGTH}
                  </div>
                </div>

                {/* Buttons */}
                <div className="d-flex justify-content-end gap-2">
                  <button
                    className="btn btn-sm custom-outline-btn"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>

                  <button className="btn btn-sm custom-outline-btn">
                    Apply
                  </button>
                </div>

              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default QuickApplyLeave;