import React, { useState } from "react";
import axios from "axios";

function AddLogo() {
  const [showModal, setShowModal] = useState(false);
  const [logo, setLogo] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    setLogo(file);

    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleUpload = async () => {
    if (!logo) {
      alert("Please select logo");
      return;
    }

    const token = localStorage.getItem("token");
    const formData = new FormData();
    formData.append("logo", logo);

    try {
      await axios.put(
        "http://localhost:5000/organization/logo",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Logo uploaded successfully");

      // reset state
      setShowModal(false);
      setLogo(null);
      setPreview(null);

    } catch (err) {
      console.log(err);
      alert("Upload failed");
    }
  };

  return (
    <>
      {/* ✅ Button here */}
      <button
        className="btn btn-primary"
        onClick={() => setShowModal(true)}
      >
        Add Logo
      </button>

      {/* ✅ Modal */}
      {showModal && (
        <div
          className="modal fade show"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(0,0,0,0.5)",
            position: "fixed",
            inset: 0,
            zIndex: 1050,
          }}
        >
          <div
            className="modal-dialog"
            style={{ maxWidth: "500px", width: "95%" }}
          >
            <div className="modal-content">

              <div
                className="modal-header text-white"
                style={{ backgroundColor: "#3A5FBE" }}
              >
                <h5 className="modal-title mb-0">Organization Logo</h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setShowModal(false)}
                />
              </div>

              <div className="modal-body">
                {preview && (
                  <img
                    src={preview}
                    alt="Preview"
                    style={{ height: "80px", marginBottom: "10px" }}
                  />
                )}

                <input
                  type="file"
                  className="form-control"
                  onChange={handleLogoChange}
                />
              </div>

              <div className="modal-footer border-0">
                <button
                  className="btn btn-sm custom-outline-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button
                  className="btn btn-sm custom-outline-btn"
                  onClick={handleUpload}
                >
                  Upload
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default AddLogo;