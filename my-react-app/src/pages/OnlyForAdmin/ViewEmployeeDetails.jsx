import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const ViewEmployeeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [employee, setEmployee] = useState(null);
  const [editData, setEditData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  const [profileImage, setProfileImage] = useState(null);
// const [pdfFile, setPdfFile] = useState(null);

const [panPdf, setPanPdf] = useState(null);
const [aadharPdf, setAadharPdf] = useState(null);

const handleProfileImageChange = (e) => {
  setProfileImage(e.target.files[0]);
};

const handlePanPdfChange = (e) => {
  setPanPdf(e.target.files[0]);
};

const handleAadharPdfChange = (e) => {
  setAadharPdf(e.target.files[0]);
};

const handlePdfChange = (e) => {
  setPdfFile(e.target.files[0]);
};

  const token = localStorage.getItem("token");
  const storedUserId = localStorage.getItem("userId");
  const storedRole = localStorage.getItem("role");

  useEffect(() => {
    fetchEmployee();
  }, []);

  const fetchEmployee = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/employee/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setEmployee(res.data);
      setEditData(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value,
    });
  };

  const handleNestedChange = (parent, field, value) => {
    setEditData({
      ...editData,
      [parent]: {
        ...editData[parent],
        [field]: value,
      },
    });
  };

  const handleEmergencyChange = (index, field, value) => {
    const updated = [...editData.emergencyContacts];
    updated[index][field] = value;
    setEditData({ ...editData, emergencyContacts: updated });
  };

//   const handleUpdate = async () => {
//     try {
//       await axios.put(
//         `http://localhost:5000/employee/${id}`,
//         editData,
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       alert("Employee Updated Successfully");
//       setIsEditing(false);
//       fetchEmployee();
//     } catch (error) {
//       console.error(error);
//     }
//   };

const handleUpdate = async () => {
  try {
    const formData = new FormData();

    // Basic fields
    formData.append("name", editData.name || "");
    formData.append("contact", editData.contact || "");
    formData.append("gender", editData.gender || "");
    formData.append("maritalStatus", editData.maritalStatus || "");
    formData.append("salary", editData.salary || "");
    formData.append("role", editData.role || "");
    formData.append("designation", JSON.stringify(editData.designation || {}));
    formData.append("department", JSON.stringify(editData.department || {}));
    formData.append("dob", editData.dob || "");
    formData.append("dateOfJoining", editData.dateOfJoining || "");
    formData.append("manager", editData.manager || "");
    formData.append("panNumber", editData.panNumber || "");
    formData.append("aadharNumber", editData.aadharNumber || "");

    // Nested Objects
    formData.append(
      "currentAddress",
      JSON.stringify(editData.currentAddress || {})
    );

    formData.append(
      "permanentAddress",
      JSON.stringify(editData.permanentAddress || {})
    );

    formData.append(
      "bankDetails",
      JSON.stringify(editData.bankDetails || {})
    );

    formData.append(
      "emergencyContacts",
      JSON.stringify(editData.emergencyContacts || [])
    );

    // Files
    if (profileImage) {
      formData.append("image", profileImage);
    }

    if (panPdf) {
      formData.append("panCardPdf", panPdf);
    }

    if (aadharPdf) {
      formData.append("aadharCardPdf", aadharPdf);
    }

    await axios.put(
      `http://localhost:5000/employee/${id}`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );

    alert("Employee Updated Successfully ✅");
    setIsEditing(false);
    fetchEmployee();

  } catch (error) {
    console.error("Update Error:", error);
    alert("Update Failed ❌");
  }
};

  //  Loading Spinner
if (loading)
  return (
    <div
      className="d-flex flex-column justify-content-center align-items-center"
      style={{ minHeight: "100vh" }}
    >
      <div
        className="spinner-grow"
        role="status"
        style={{ width: "4rem", height: "4rem", color: "#3A5FBE" }}
      >
        <span className="visually-hidden">Loading...</span>
      </div>

      <p className="mt-3 fw-semibold" style={{ color: "#3A5FBE" }}>
        Loading employee details...
      </p>
    </div>
  );

//  If employee not found
if (!employee)
  return (
    <div
      className="d-flex flex-column justify-content-center align-items-center"
      style={{ minHeight: "100vh" }}
    >
      <div
        className="spinner-border"
        role="status"
        style={{ width: "3rem", height: "3rem", color: "#3A5FBE" }}
      >
        <span className="visually-hidden">Loading...</span>
      </div>

      <p className="mt-3 text-muted">No employee data available...</p>
    </div>
  );

  const canEdit =
    storedRole === "admin" ||
    storedUserId === employee._id;

    const formatLabel = (text) => {
  return text
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (str) => str.toUpperCase());
};

  return (
    <div
    className="container-fluid p-3 p-md-4"
    style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}
    >
    <div
      className="card shadow-sm border-0 rounded"
      style={{ maxWidth: "1200px", margin: "0 auto" }}
    >

{/* HEADER */}
      <div className="d-flex flex-md-row align-items-center justify-content-between p-2 p-md-3 gap-3">

        {/* LEFT SIDE */}
        <div className="d-flex flex-md-row align-items-center gap-2 gap-md-3 w-100 w-md-auto">

          <div className="d-flex flex-column align-items-center text-center">

            <label className="form-label fw-semibold text-primary mb-2">
              Profile Image
            </label>

            {/* IMAGE */}
            {profileImage instanceof File ? (
              <img
                src={URL.createObjectURL(profileImage)}
                alt="Profile Preview"
                style={{
                  width: "100px",
                  height: "100px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  marginBottom: "5px",
                  objectPosition: "center 0%"
                }}
              />
            ) : employee.image ? (
              <img
                src={`http://localhost:5000/uploads/${employee.image}`}
                alt="Profile"
                style={{
                  width: "100px",
                  height: "100px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  marginBottom: "5px",
                  objectPosition: "center 0%"
                }}
              />
            ) : (
              <img
                src="/myprofile.jpg"
                alt="Profile"
                style={{
                  width: "100px",
                  height: "100px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  marginBottom: "5px"
                }}
              />
            )}

            {/* FILE INPUT */}
            {isEditing && (
              <>
                <input
                  type="file"
                  className="form-control form-control-sm bg-light border-0 mt-2"
                  style={{ maxWidth: "250px" }}
                  accept="image/*"
                  onChange={handleProfileImageChange}
                />

                {/* FILE NAME OR MESSAGE */}
                {profileImage instanceof File ? (
                  <p className="text-muted small mb-0 mt-1">
                    Selected: {profileImage.name}
                  </p>
                ) : (
                  <p className="text-muted small mb-0 mt-1">
                    No image selected
                  </p>
                )}

                {/* REMOVE BUTTON */}
                {(employee?.image || profileImage) && (
                  <div style={{ marginTop: 8 }}>
                    <button
                      type="button"
                      className="btn btn-outline-danger btn-sm mt-2"
                      onClick={() => setProfileImage(null)}
                    >
                      Remove
                    </button>
                  </div>
                )}
              </>
            )}

          </div>

          {/* NAME */}
          <div>
            <h4 className="mb-0 text-capitalize">{employee.name}</h4>
          </div>

        </div>

        {/* RIGHT SIDE BUTTONS */}
        <div className="d-flex gap-2">

          {canEdit && !isEditing && (
            <button
              className="btn btn-sm btn-outline-primary"
              style={{ minWidth: 90 }}
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>
          )}

          {isEditing && (
            <>
              <button
                className="btn btn-sm btn-outline-primary"
                style={{ minWidth: 90 }}
                onClick={handleUpdate}
              >
                Save
              </button>

              <button
                className="btn btn-sm btn-outline-primary"
                style={{ minWidth: 90 }}
                onClick={() => {
                  setIsEditing(false);
                  setEditData(employee);
                  setProfileImage(null);
                }}
              >
                Cancel
              </button>
            </>
          )}

        </div>
      </div>
      <div className="card-body">
        {/* BASIC INFO */}
          <h6 className="fw-bold text-primary mb-3">Personal Details</h6>

          <div className="row g-3">

            {/* Employee ID */}
            <div className="col-md-6">
              <label className="form-label" style={{ color: "#007BFF" }}>
                Employee ID:
              </label>

              {isEditing ? (
                <input
                  type="text"
                  name="employeeId"
                  value={editData.employeeId || ""}
                  onChange={(e) =>
                    handleChange({
                      target: { name: "employeeId", value: e.target.value },
                    })
                  }
                  className="form-control bg-light border-0"
                />
              ) : (
                <div className="form-control bg-light border-0">
                  {employee.employeeId || "-"}
                </div>
              )}
            </div>

            {/* Name */}
            <div className="col-md-6">
              <label className="form-label" style={{ color: "#007BFF" }}>
                Name:
              </label>

              {isEditing ? (
                <input
                  type="text"
                  name="name"
                  value={editData.name || ""}
                  onChange={(e) =>
                    handleChange({ target: { name: "name", value: e.target.value } })
                  }
                  className="form-control bg-light border-0"
                />
              ) : (
                <div
                  className="form-control bg-light border-0"
                  style={{ textTransform: "capitalize" }}
                >
                  {employee.name || "-"}
                </div>
              )}
            </div>

            {/* Email */}
            <div className="col-md-6">
              <label className="form-label" style={{ color: "#007BFF" }}>
                Email:
              </label>

              {isEditing ? (
                <input
                  type="text"
                  name="email"
                  value={editData.email || ""}
                  className="form-control bg-secondary-subtle text-muted border-0"
                  readOnly
                />
              ) : (
                <div className="form-control bg-light border-0">
                  {employee.email || "-"}
                </div>
              )}
            </div>

            {/* Contact */}
            <div className="col-md-6">
              <label className="form-label" style={{ color: "#007BFF" }}>
                Contact:
              </label>

              {isEditing ? (
                <input
                  type="text"
                  name="contact"
                  value={editData.contact || ""}
                  onChange={(e) =>
                    handleChange({ target: { name: "contact", value: e.target.value } })
                  }
                  className="form-control bg-light border-0"
                />
              ) : (
                <div className="form-control bg-light border-0">
                  {employee.contact || "-"}
                </div>
              )}
            </div>

            {/* Gender */}
            <div className="col-md-6">
              <label className="form-label" style={{ color: "#007BFF" }}>
                Gender:
              </label>

              {isEditing ? (
                <input
                  type="text"
                  name="gender"
                  value={editData.gender || ""}
                  onChange={(e) =>
                    handleChange({ target: { name: "gender", value: e.target.value } })
                  }
                  className="form-control bg-light border-0"
                />
              ) : (
                <div
                  className="form-control bg-light border-0"
                  style={{ textTransform: "capitalize" }}
                >
                  {employee.gender || "-"}
                </div>
              )}
            </div>

            {/* Marital Status */}
            <div className="col-md-6">
              <label className="form-label" style={{ color: "#007BFF" }}>
                Marital Status:
              </label>

              {isEditing ? (
                <input
                  type="text"
                  name="maritalStatus"
                  value={editData.maritalStatus || ""}
                  onChange={(e) =>
                    handleChange({
                      target: { name: "maritalStatus", value: e.target.value },
                    })
                  }
                  className="form-control bg-light border-0"
                />
              ) : (
                <div
                  className="form-control bg-light border-0"
                  style={{ textTransform: "capitalize" }}
                >
                  {employee.maritalStatus || "-"}
                </div>
              )}
            </div>

          </div>
          <div className="row g-3 mt-3">
         
                <div className="col-md-6">
                <label className="form-label" style={{ color: "#007BFF" }}>
                  Role:
                </label>

                {isEditing ? (
                  <input
                    type="text"
                    name="role"
                    value={editData.role || ""}
                    onChange={(e) =>
                      handleChange({
                        target: { name: "role", value: e.target.value },
                      })
                    }
                     className="form-control bg-light border-0"
                  />
                ) : (
                  <div  className="form-control bg-light border-0">
                    {employee.role || "-"}
                  </div>
                )}
              </div>
            
            
            <div className="col-md-6">
              <label className="form-label" style={{ color: "#007BFF" }}>
                Designation:
              </label>

              {isEditing ? (
                <input
                  type="text"
                  name="designation"
                  value={editData.designation?.name || ""}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      designation: { ...editData.designation, name: e.target.value },
                    })
                  }
                  className="form-control bg-light border-0"
                />
              ) : (
                <div className="form-control bg-light border-0">
                  {employee.designation?.name || "-"}
                </div>
              )}
            </div>
          </div>

          <div className="row g-3 mt-3">
          <div className="col-md-6">
                <label className="form-label" style={{ color: "#007BFF" }}>
                  Department:
                </label>

                {isEditing ? (
                  <input
                    type="text"
                    name="department"
                    value={editData.department?.name || ""}
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        department: { ...editData.department, name: e.target.value },
                      })
                    }
                    className="form-control bg-light border-0"
                  />
                ) : (
                  <div className="form-control bg-light border-0">
                    {employee.department?.name || "-"}
                  </div>
                )}
              </div>
              <div className="col-md-6">
                <label className="form-label" style={{ color: "#007BFF" }}>
                  Salary:
                </label>

                {isEditing ? (
                  <input
                    type="number"
                    name="salary"
                    value={editData.salary || ""}
                    onChange={(e) =>
                      handleChange({
                        target: { name: "salary", value: e.target.value },
                      })
                    }
                    className="form-control bg-light border-0"
                  />
                ) : (
                  <div className="form-control bg-light border-0">
                    {employee.salary || "-"}
                  </div>
                )}
              </div>
                  </div>
                  {/* DOB & DOJ */}
                  <div className="row g-3 mt-3">
                    <div className="col-md-6">
                      <label className="form-label" style={{ color: "#007BFF" }}>
                        Date Of Birth:
                      </label>

                      {isEditing ? (
                        <input
                          type="date"
                          name="dob"
                          value={
                            editData.dob
                              ? new Date(editData.dob).toISOString().split("T")[0]
                              : ""
                          }
                          onChange={(e) =>
                            handleChange({
                              target: { name: "dob", value: e.target.value },
                            })
                          }
                          className="form-control bg-light border-0"
                        />
                      ) : (
                        <div className="form-control bg-light border-0">
                          {employee.dob
                            ? new Date(employee.dob).toLocaleDateString()
                            : "-"}
                        </div>
                      )}
                    </div>

                    <div className="col-md-6">
                    <label className="form-label" style={{ color: "#007BFF" }}>
                      Date Of Joining:
                    </label>

                    {isEditing ? (
                      <input
                        type="date"
                        name="dateOfJoining"
                        value={
                          editData.dateOfJoining
                            ? new Date(editData.dateOfJoining).toISOString().split("T")[0]
                            : ""
                        }
                        onChange={(e) =>
                          handleChange({
                            target: { name: "dateOfJoining", value: e.target.value },
                          })
                        }
                        className="form-control bg-light border-0"
                      />
                    ) : (
                      <div className="form-control bg-light border-0">
                        {employee.dateOfJoining
                          ? new Date(employee.dateOfJoining).toLocaleDateString()
                          : "-"}
                      </div>
                    )}
                  </div>
                  </div>
                  <div className="row g-3 mt-3">

                    <div className="col-md-6">
                <label className="form-label" style={{ color: "#007BFF" }}>
                  Assign Manager
                </label>

                {isEditing ? (
                  <input
                    type="text"
                    name="manager"
                    value={editData.manager || ""}
                    onChange={(e) =>
                      handleChange({
                        target: { name: "manager", value: e.target.value },
                      })
                    }
                    className="form-control bg-light border-0"
                  />
                ) : (
                  <div className="form-control bg-light border-0">
                    {employee.manager || "-"}
                  </div>
                )}
              </div>
             </div>

                {/* ADDRESS */}
            <h6 className="fw-bold text-primary mt-4">Current Address</h6>

            <div className="row g-3">
              {["street", "city", "state", "country", "pincode"].map((field) => (
                <div key={field} className="col-md-6">

                  {!isEditing && (
                    <label className="form-label text-primary">
                      {field.charAt(0).toUpperCase() + field.slice(1)}:
                    </label>
                  )}

                  {isEditing ? (
                    <EditableNestedField
                      label={field}
                      isEditing={isEditing}
                      value={editData.currentAddress?.[field]}
                      onChange={(v) =>
                        handleNestedChange("currentAddress", field, v)
                      }
                        className="form-control bg-light border-0"

                    />
                  ) : (
                    <div
                      className="form-control bg-light border-0"
                      style={{ textTransform: "capitalize" }}
                    >
                      {editData.currentAddress?.[field] || "-"}
                    </div>
                  )}

                </div>
              ))}
            </div>
            {/* Permanent Address */}
            <h6 className="fw-bold text-primary mt-4">Permanent Address</h6>

            <div className="row g-3">
              {["street", "city", "state", "country", "pincode"].map((field) => (
                <div key={field} className="col-md-6">

                  {!isEditing && (
                    <label className="form-label text-primary">
                      {field.charAt(0).toUpperCase() + field.slice(1)}:
                    </label>
                  )}

                  {isEditing ? (
                    <EditableNestedField
                      label={field}
                      isEditing={isEditing}
                      value={editData.permanentAddress?.[field]}
                      onChange={(v) =>
                        handleNestedChange("permanentAddress", field, v)
                      }
                      className={`form-control border-0 ${
                        ["street", "city", "state", "pincode"].includes(field)
                          ? "bg-secondary-subtle text-muted"
                          : "bg-light"
                      }`}
                      readOnly
                    />
                  ) : (
                    <div
                      className="form-control bg-light border-0"
                      style={{ textTransform: "capitalize" }}
                    >
                      {editData.permanentAddress?.[field] || "-"}
                    </div>
                  )}

                </div>
              ))}
            </div>
    
      {/* Bank Details */}
    <h6 className="fw-bold text-primary mt-4">Bank Details</h6>

    <div className="row g-3">
      {["bankName", "accountNumber", "ifscCode"].map((field) => (
        <div key={field} className="col-md-6">

          <label className="form-label text-primary">
            {formatLabel(field)}:
          </label>

          {isEditing ? (
            <input
              type="text"
              name={`bankDetails.${field}`}
              value={editData.bankDetails?.[field] || ""}
              onChange={(e) =>
                handleNestedChange("bankDetails", field, e.target.value)
              }
              className="form-control bg-light border-0"
            />
          ) : (
            <div className="form-control bg-light border-0">
              {editData.bankDetails?.[field] || "-"}
            </div>
          )}

        </div>
      ))}
    </div>


      {/* PF & UAN Details */}
    <h6 className="fw-bold text-primary mt-4">PF & UAN Details</h6>

    <div className="row g-3">

            {/* UAN Number */}
            <div className="col-md-6">
              <label className="form-label text-primary">UAN Number:</label>

              {isEditing ? (
                <input
                  type="text"
                  name="bankDetails.uanNumber"
                  value={editData.bankDetails?.uanNumber || ""}
                  onChange={(e) =>
                    handleNestedChange("bankDetails", "uanNumber", e.target.value)
                  }
                  className="form-control bg-light border-0"
                />
              ) : (
                <div className="form-control bg-light border-0">
                  {editData.bankDetails?.uanNumber || "-"}
                </div>
              )}
            </div>

            {/* PF Number */}
            <div className="col-md-6">
              <label className="form-label text-primary">PF Number:</label>

              {isEditing ? (
                <input
                  type="text"
                  name="bankDetails.pfNumber"
                  value={editData.bankDetails?.pfNumber || ""}
                  onChange={(e) =>
                    handleNestedChange("bankDetails", "pfNumber", e.target.value)
                  }
                  className="form-control bg-light border-0"
                />
              ) : (
                <div className="form-control bg-light border-0">
                  {editData.bankDetails?.pfNumber || "-"}
                </div>
              )}
            </div>

          </div>
        {/* EMERGENCY */}
        <h6 className="fw-bold text-primary mt-4">Emergency Contacts</h6>

        {employee.emergencyContacts?.map((contact, index) => (
          <div key={index} className="row g-3 mb-3">

            {/* Relative Name */}
            <div className="col-md-6">
              <label className="form-label text-primary">Relative Name:</label>

              {isEditing ? (
                <input
                  type="text"
                  value={editData.emergencyContacts[index]?.relativeName || ""}
                  onChange={(e) =>
                    handleEmergencyChange(index, "relativeName", e.target.value)
                  }
                  className="form-control bg-light border-0"
                />
              ) : (
                <div className="form-control bg-light border-0 text-capitalize">
                  {editData.emergencyContacts[index]?.relativeName || "-"}
                </div>
              )}
            </div>

          {/* Contact Number */}
          <div className="col-md-6">
            <label className="form-label text-primary">Contact Number:</label>

            {isEditing ? (
              <input
                type="text"
                value={editData.emergencyContacts[index]?.contactNumber || ""}
                onChange={(e) =>
                  handleEmergencyChange(index, "contactNumber", e.target.value)
                }
                className="form-control bg-light border-0"
              />
            ) : (
              <div className="form-control bg-light border-0">
                {editData.emergencyContacts[index]?.contactNumber || "-"}
              </div>
            )}
          </div>

          {/* Relation */}
          <div className="col-md-6">
            <label className="form-label text-primary">Relation:</label>

            {isEditing ? (
              <input
                type="text"
                value={editData.emergencyContacts[index]?.relation || ""}
                onChange={(e) =>
                  handleEmergencyChange(index, "relation", e.target.value)
                }
                className="form-control bg-light border-0"
              />
            ) : (
              <div className="form-control bg-light border-0 text-capitalize">
                {editData.emergencyContacts[index]?.relation || "-"}
              </div>
            )}
          </div>

        </div>
      ))}
        {/* PAN & AADHAAR */}
       <h6 className="fw-bold text-primary mt-4">Government Details</h6>

<div className="row g-3 mb-3">

  {/* PAN Number */}
  <div className="col-md-6">
    <label className="form-label text-primary">PAN Number:</label>

            {isEditing ? (
              <input
                type="text"
                value={editData.panNumber || ""}
                onChange={(e) =>
                  handleChange({ target: { name: "panNumber", value: e.target.value } })
                }
                className="form-control bg-light border-0"
              />
            ) : (
              <div className="form-control bg-light border-0 text-uppercase">
                {editData.panNumber || "-"}
              </div>
            )}
          </div>

          {/* Aadhaar Number */}
          <div className="col-md-6">
            <label className="form-label text-primary">Aadhaar Number:</label>

            {isEditing ? (
              <input
                type="text"
                value={editData.aadharNumber || ""}
                onChange={(e) =>
                  handleChange({ target: { name: "aadharNumber", value: e.target.value } })
                }
                className="form-control bg-light border-0"
              />
            ) : (
              <div className="form-control bg-light border-0">
                {editData.aadharNumber || "-"}
              </div>
            )}
          </div>

        </div>
        {/* SALARY - Only Admin 
        {storedRole === "admin" && (
          <Section title="Salary">
            <EditableField
              label="Salary"
              isEditing={isEditing}
              value={editData.salary}
              onChange={(v) =>
                handleChange({ target: { name: "salary", value: v } })
              }
            />
            <Field label="Salary Type" value={employee.salaryType} />
          </Section>
        )} 

<div className="text-center mb-4">
  
    {employee.image ? (
  <img
    src={`http://localhost:5000/uploads/${employee.image}`}
    alt="Profile"
    width="150"
    height="150"
    className="rounded-circle border"
    style={{ objectFit: "cover" }}
  />
  ) : (
    <p>No Profile Image</p>
  )}

  {isEditing && (
    <div className="mt-2">
      <input
        type="file"
        className="form-control"
        accept="image/*"
        onChange={handleProfileImageChange}
      />
    </div>
  )}
</div>
 */}
{/* DOCUMENT SECTION */}
      <h6 className="fw-bold text-primary mt-4">Documents</h6>

      <div className="d-flex gap-4 flex-wrap">

        {[
          { field: "panCardPdf", label: "PAN Card", handler: handlePanPdfChange },
          { field: "aadharCardPdf", label: "Aadhaar Card", handler: handleAadharPdfChange },
        ].map(({ field, label, handler }) => {
          const file = employee[field];
          const fileType = file ? (file.endsWith(".pdf") ? "pdf" : "image") : null;
          const href = file ? `http://localhost:5000/uploads/${file}` : null;

          return (
            <div key={field} className="d-flex flex-column mb-3">
              <label className="form-label text-primary">{label}</label>

              {isEditing ? (
                <input
                  type="file"
                  name={field}
                  accept=".jpg,.jpeg,.png,application/pdf"
                  onChange={handler}
                />
              ) : !file ? (
                <div >-</div>
              ) : (
                <a href={href} target="_blank" rel="noreferrer">
                  {fileType === "pdf" && (
                    <img src="/pdfimg.png" alt="PDF" style={{ width: "50px" }} />
                  )}
                  {fileType === "image" && (
                    <img src="/jpgimg.jpeg" alt="Image" style={{ width: "50px" }} />
                  )}
                </a>
              )}
            </div>
          );
        })}
    </div>
  </div>
</div>
       <div className="text-end mt-3">
       <button
     className="btn btn-sm btn-outline-primary"
      style={{ minWidth: 90 }}
      onClick={() => navigate(-1)}
    >
      Back
    </button>
    </div>
    </div>
  );
};

const Section = ({ title, children }) => (
  <>
    <h5 >{title}</h5>
    <hr />
    {children}
  </>
);

const Field = ({ label, value }) => (
  <p ><strong>{label}:</strong> {value || "N/A"}</p>
);

const EditableField = ({ label, value, isEditing, onChange }) => (
  <p>
    <strong>{label}:</strong>{" "}
    {isEditing ? (
      <input
        
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
         className="form-control bg-light border-0"
      />
    ) : (
      value || "N/A"
    )}
  </p>
);

const EditableNestedField = ({ label, value, isEditing, onChange }) => (
  <p>
    <p className="form-label text-primary">{label}:</p>{" "}
    {isEditing ? (
      <input
         className="form-control bg-light border-0"
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
      />
    ) : (
      value || "N/A"
    )}
  </p>
);

export default ViewEmployeeDetails;