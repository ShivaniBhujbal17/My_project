// // import React, { useEffect, useState } from "react";
// // import axios from "axios";

// // function MyProfile() {
// //   const token = localStorage.getItem("token");
// //   const role = localStorage.getItem("role");

// //   const [user, setUser] = useState(null);

// //   useEffect(() => {
// //     const fetchProfile = async () => {
// //       const url =
// //         role === "admin"
// //           ? "http://localhost:5000/admin/profile"
// //           : "http://localhost:5000/employee/profile";

// //       const res = await axios.get(url, {
// //         headers: { Authorization: `Bearer ${token}` },
// //       });

// //       setUser(res.data);
// //     };

// //     fetchProfile();
// //   }, [role, token]);

// //   if (!user) return <p>Loading...</p>;
// // console.log("user",user)
// //   return (
// //     <div className="container mt-4">
// //       <h3>My Profile</h3>
// //       <p><strong>Name:</strong> {user.name}</p>
// //       <p><strong>Email:</strong> {user.email}</p>
// //       <p><strong>Role:</strong> {user.role}</p>
// //      <p><strong>Department:</strong> {user.department?.name}</p>
// // <p><strong>Designation:</strong> {user.designation?.name}</p>
// //     </div>
// //   );
// // }

// // export default MyProfile;


// import React, { useEffect, useState } from "react";
// import axios from "axios";

// function MyProfile() {
//   const token = localStorage.getItem("token");
//   const role = localStorage.getItem("role");

//   const [user, setUser] = useState(null);
//   const [editData, setEditData] = useState({});
//   const [isEditing, setIsEditing] = useState(false);

//   const [profileImage, setProfileImage] = useState(null);
//   const [panPdf, setPanPdf] = useState(null);
//   const [aadharPdf, setAadharPdf] = useState(null);

//   const profileUrl =
//     role === "admin"
//       ? "http://localhost:5000/admin/profile"
//       : "http://localhost:5000/employee/profile";

//   const updateUrl =
//     role === "admin"
//       ? "http://localhost:5000/admin/update-profile"
//       : "http://localhost:5000/employee/update-profile";

//   useEffect(() => {
//     fetchProfile();
//   }, []);

//   const fetchProfile = async () => {
//     const res = await axios.get(profileUrl, {
//       headers: { Authorization: `Bearer ${token}` },
//     });
//     setUser(res.data);
//     setEditData(res.data);
//   };

//   const handleChange = (e) => {
//     setEditData({ ...editData, [e.target.name]: e.target.value });
//   };

//   const handleUpdate = async () => {
//     try {
//       const formData = new FormData();

//       formData.append("name", editData.name || "");
//       formData.append("email", editData.email || "");
//       formData.append("contact", editData.contact || "");

//       if (profileImage) formData.append("image", profileImage);
//       if (panPdf) formData.append("panCardPdf", panPdf);
//       if (aadharPdf) formData.append("aadharCardPdf", aadharPdf);

//       await axios.put(updateUrl, formData, {
//         headers: {
//           Authorization: `Bearer ${token}`,
//           "Content-Type": "multipart/form-data",
//         },
//       });

//       alert("Profile Updated Successfully ✅");
//       setIsEditing(false);
//       fetchProfile();
//     } catch (error) {
//       console.error(error);
//       alert("Update Failed ❌");
//     }
//   };

//   if (!user) return <p>Loading...</p>;
// console.log("profile",user)
//   return (
//     <div className="container mt-4">
//       <h3>My Profile</h3>

//       {/* PROFILE IMAGE */}
//       <div className="mb-3">
//         {user.image ? (
//           <img
//             src={`http://localhost:5000/uploads/${user.image}`}
//             alt="Profile"
//             width="120"
//             height="120"
//             className="rounded-circle border"
//             style={{ objectFit: "cover" }}
//           />
//         ) : (
//           <p>No Profile Image</p>
//         )}

//         {isEditing && (
//           <input
//             type="file"
//             className="form-control mt-2"
//             onChange={(e) => setProfileImage(e.target.files[0])}
//           />
//         )}
//       </div>

//       {/* BASIC DETAILS */}
//       <div className="mb-2">
//         <strong>Name:</strong>{" "}
//         {isEditing ? (
//           <input
//             name="name"
//             value={editData.name || ""}
//             onChange={handleChange}
//             className="form-control"
//           />
//         ) : (
//           user.name
//         )}
//       </div>

//       <div className="mb-2">
//         <strong>Email:</strong>{" "}
//         {isEditing ? (
//           <input
//             name="email"
//             value={editData.email || ""}
//             onChange={handleChange}
//             className="form-control"
//           />
//         ) : (
//           user.email
//         )}
//       </div>

//       <p><strong>Role:</strong> {user.role}</p>
//       <p><strong>Department:</strong> {user.department?.name}</p>
//       <p><strong>Designation:</strong> {user.designation?.name}</p>

//       {/* PAN PDF */}
//       <div className="mt-3">
//         <strong>PAN Card:</strong><br/>
//         {user.panCardPdf ? (
//           <a
//             href={`http://localhost:5000/uploads/${user.panCardPdf}`}
//             target="_blank"
//             rel="noreferrer"
//             className="btn btn-outline-primary btn-sm"
//           >
//             View PAN
//           </a>
//         ) : (
//           <p>No PAN Uploaded</p>
//         )}

//         {isEditing && (
//           <input
//             type="file"
//             className="form-control mt-2"
//             accept="application/pdf"
//             onChange={(e) => setPanPdf(e.target.files[0])}
//           />
//         )}
//       </div>

//       {/* AADHAAR PDF */}
//       <div className="mt-3">
//         <strong>Aadhaar Card:</strong><br/>
//         {user.aadharCardPdf ? (
//           <a
//             href={`http://localhost:5000/uploads/${user.aadharCardPdf}`}
//             target="_blank"
//             rel="noreferrer"
//             className="btn btn-outline-primary btn-sm"
//           >
//             View Aadhaar
//           </a>
//         ) : (
//           <p>No Aadhaar Uploaded</p>
//         )}

//         {isEditing && (
//           <input
//             type="file"
//             className="form-control mt-2"
//             accept="application/pdf"
//             onChange={(e) => setAadharPdf(e.target.files[0])}
//           />
//         )}
//       </div>

//       {/* BUTTONS */}
//       <div className="mt-4">
//         {isEditing ? (
//           <>
//             <button
//               className="btn btn-success me-2"
//               onClick={handleUpdate}
//             >
//               Save
//             </button>
//             <button
//               className="btn btn-secondary"
//               onClick={() => setIsEditing(false)}
//             >
//               Cancel
//             </button>
//           </>
//         ) : (
//           <button
//             className="btn btn-primary"
//             onClick={() => setIsEditing(true)}
//           >
//             Edit Profile
//           </button>
//         )}
//       </div>
//     </div>
//   );
// }

// export default MyProfile;

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";


function MyProfile() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [org, setOrg] = useState(null);
  const [editData, setEditData] = useState({});
  const [isEditing, setIsEditing] = useState(false);
  const navigate = useNavigate();
  const [profileImage, setProfileImage] = useState(null);
  const [panPdf, setPanPdf] = useState(null);
  const [aadharPdf, setAadharPdf] = useState(null);
  const [removeImage, setRemoveImage] = useState(false);

  const profileUrl =
    role === "admin"
      ? "http://localhost:5000/admin/profile"
      : "http://localhost:5000/employee/profile";

  const updateUrl =
    role === "admin"
      ? "http://localhost:5000/admin/update-profile"
      : "http://localhost:5000/employee/update-profile";

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const res = await axios.get(profileUrl, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setUser(res.data);
      setEditData(res.data);

      // fetch organization details if admin
      if (res.data.role === "admin" && res.data.orgId) {
        const orgRes = await axios.get(
          `http://localhost:5000/organization/${res.data.orgId}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        setOrg(orgRes.data);
      }
    } catch (error) {
      console.error(error);
    }finally {
    setLoading(false);
  }
  };

  const handleChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async () => {
    try {
      const formData = new FormData();

      formData.append("name", editData.name || "");
      formData.append("email", editData.email || "");
      formData.append("contact", editData.contact || "");
      // ✅ Current Address fields
    formData.append("street", editData.currentAddress?.street || "");
    formData.append("city", editData.currentAddress?.city || "");
    formData.append("state", editData.currentAddress?.state || "");
    formData.append("country", editData.currentAddress?.country || "");
    formData.append("pincode", editData.currentAddress?.pincode || "");


      if (profileImage) formData.append("image", profileImage);
      if (removeImage) {
        formData.append("removeImage", "true");
      }
      if (panPdf) formData.append("panCardPdf", panPdf);
      if (aadharPdf) formData.append("aadharCardPdf", aadharPdf);

      await axios.put(updateUrl, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Profile Updated Successfully ✅");
      setIsEditing(false);
      fetchProfile();
    } catch (error) {
      console.error(error);
      alert("Update Failed ❌");
    }
  };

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
        Loading profile...
      </p>
    </div>
  );

if (!user)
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

      <p className="mt-3 text-muted">Profile data not found...</p>
    </div>
  );
  console.log("user",user)
  return (
    <div
   className="container-fluid p-3 p-md-4 "
  style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}
>
  <div
    className="card shadow-sm border-0 rounded"
    style={{ maxWidth: "1200px", margin: "0 auto" }}
  >
    {/* HEADER */}
    <div className="d-flex flex-md-row flex-column align-items-center justify-content-between p-2 p-md-3 gap-3">

      {/* LEFT SIDE : IMAGE + NAME */}
      <div className="d-flex flex-row align-items-center gap-2 gap-md-3 w-100 w-md-auto">

        <div className="d-flex flex-column align-items-center text-center">
          <label className="form-label fw-semibold text-primary mb-2">
            Profile Image
          </label>

          {/* IMAGE PREVIEW */}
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
                objectPosition: "center 0%",
              }}
            />
          ) :user.image && !removeImage ? (
            <img
              src={`http://localhost:5000/uploads/${user.image}`}
              alt="Profile"
              style={{
                width: "100px",
                height: "100px",
                borderRadius: "50%",
                objectFit: "cover",
                marginBottom: "5px",
                objectPosition: "center 0%",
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
                marginBottom: "5px",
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
                onChange={(e) => setProfileImage(e.target.files[0])}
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
              {user?.image && (
                <div style={{ marginTop: 8 }}>
                  <button
                    type="button"
                    className="btn btn-outline-danger btn-sm mt-2"
                   onClick={() => {
                      setProfileImage(null);
                      setRemoveImage(true);
                    }}
                  >
                    Remove
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* NAME */}
        <h4 className="mb-0 ms-2" style={{ textTransform: "capitalize" }}>
          {user.name}
        </h4>

      </div>

      {/* RIGHT SIDE BUTTONS */}
      <div className="d-flex gap-2">

        {!isEditing ? (
          <button
            className="btn btn-sm btn-outline-primary"
            style={{ minWidth: 90 }}
            onClick={() => setIsEditing(true)}
          >
            Edit
          </button>
        ) : (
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
              onClick={() => setIsEditing(false)}
            >
              Cancel
            </button>
          </>
        )}

      </div>
    </div>
    <div className="card-body">
     

      {/* BASIC DETAILS */}
      <h6 className="fw-bold text-primary mb-3">Personal Details</h6>

      <div className="row g-3">
        {/* NAME */}
        {/* NAME (SHOW ONLY IN EDIT MODE) */}
        {isEditing && (
          <div className="col-md-6">
            <label className="form-label text-primary">Name</label>
            <input
              name="name"
              value={editData.name || ""}
              onChange={handleChange}
              className="form-control bg-light border-0"
            />
          </div>
        )}

        {/* EMAIL */}
        <div className="col-md-6">
        <label className="form-label text-primary">Email</label>

        <div className={`form-control border-0 ${
            isEditing ? "bg-secondary-subtle text-muted" : "bg-light"
          }`}>
          {user.email}
        </div>
      </div>

       {/* ROLE */}
      <div className="col-md-6">
        <label className="form-label text-primary">Role</label>

        <div
          className={`form-control border-0 ${
            isEditing ? "bg-secondary-subtle text-muted" : "bg-light"
          }`}
        >
          {user.role}
        </div>
      </div>

        {/* ADMIN ORG DETAILS */}
        {user.role === "admin" && org && (
          <>
            <div className="col-md-6">
              <label className="form-label text-primary">Organization Name</label>

              <div
                className={`form-control border-0 ${
                  isEditing ? "bg-secondary-subtle text-muted" : "bg-light"
                }`}
              >
                {org.name}
              </div>
            </div>

            <div className="col-md-6">
              <label className="form-label text-primary">Organization Code</label>

              <div
                className={`form-control border-0 ${
                  isEditing ? "bg-secondary-subtle text-muted" : "bg-light"
                }`}
              >
                {org.orgCode}
              </div>
            </div>
          </>
        )}

        {/* EMPLOYEE DETAILS */}
        {user.role === "employee" && (
          <>
         
            <div className="col-md-6">
              <label className="form-label text-primary">Department</label>
              <div  className={`form-control border-0 ${
                  isEditing ? "bg-secondary-subtle text-muted" : "bg-light"
                }`}>
                {user.department?.name}
              </div>
            </div>

            <div className="col-md-6">
              <label className="form-label text-primary">Designation</label>
              <div  className={`form-control border-0 ${
                isEditing ? "bg-secondary-subtle text-muted" : "bg-light"
              }`}>
                {user.designation?.name}
              </div>
            </div>
             {isEditing ? (
                <div className="col-md-6">
                  <label className="form-label text-primary">Contact</label>
                  <input
                    name="contact"
                    value={editData.contact || ""}
                    onChange={handleChange}
                    className="form-control bg-light border-0"
                  />
                </div>
              ) : (
                <div className="col-md-6">
                  <label className="form-label text-primary">Contact</label>
                  <div className="form-control bg-light border-0">
                    {user.contact || "-"}
                  </div>
                </div>
              )}
             <div className="col-md-6">
              <label className="form-label text-primary">Gender</label>
              <div  className={`form-control border-0 ${
                isEditing ? "bg-secondary-subtle text-muted" : "bg-light"
              }`}>
                {user.gender}
              </div>
            </div>
             <div className="col-md-6">
              <label className="form-label text-primary">Marital Status</label>
              <div c className={`form-control border-0 ${
                isEditing ? "bg-secondary-subtle text-muted" : "bg-light"
              }`}>
               {user.maritalStatus || "-"}
              </div>
            </div>
            <div className="col-md-6">
              <label className="form-label text-primary">Salary</label>
              <div  className={`form-control border-0 ${
                isEditing ? "bg-secondary-subtle text-muted" : "bg-light"
              }`}>
                23
              </div>
            </div>
            <div className="col-md-6">
              <label className="form-label text-primary">Date Of Birth</label>
              <div  className={`form-control border-0 ${
                isEditing ? "bg-secondary-subtle text-muted" : "bg-light"
              }`}>
                
                {new Date(user.dob).toLocaleDateString("en-GB").replace(/\//g, "-")}
              </div>
            </div>
            <div className="col-md-6">
              <label className="form-label text-primary">Date Of Joining</label>
              <div  className={`form-control border-0 ${
                isEditing ? "bg-secondary-subtle text-muted" : "bg-light"
              }`}>
                {new Date(user.dateOfJoining).toLocaleDateString("en-GB").replace(/\//g, "-")}
              </div>
            </div>
            <div className="col-md-6">
              <label className="form-label text-primary"> Assign Manager</label>
              <div  className={`form-control border-0 ${
                  isEditing ? "bg-secondary-subtle text-muted" : "bg-light"
                }`}>
                 Assign Manager
              </div>
            </div>

            <h6 className="fw-bold text-primary mt-4  mb-0">Current Address</h6>
          <div className="row g-3 mt-0">
            {["street", "city", "state", "country", "pincode"].map((field) => (
              <div key={field} className="col-md-6">

                <label className="form-label text-primary">
                  {field.charAt(0).toUpperCase() + field.slice(1)}
                </label>

                {isEditing ? (
                  <input
                    type="text"
                    value={editData.currentAddress?.[field] || ""}
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        currentAddress: {
                          ...editData.currentAddress,
                          [field]: e.target.value
                        }
                      })
                    }
                    className="form-control bg-light border-0"
                  />
                ) : (
                  <div
                    className="form-control bg-light border-0"
                    style={{ textTransform: "capitalize" }}
                  >
                    {user.currentAddress?.[field] || "-"}
                  </div>
                )}

              </div>
            ))}
          </div>

          <h6 className="fw-bold text-primary mt-4 mb-0">Permanent Address</h6>
          <div className="row g-3 mt-0">
            {["street", "city", "state", "country", "pincode"].map((field) => (
              <div key={field} className="col-md-6">

                <label className="form-label text-primary">
                  {field.charAt(0).toUpperCase() + field.slice(1)}
                </label>

                <div
                  className={`form-control border-0 ${
                          isEditing ? "bg-secondary-subtle text-muted" : "bg-light"
                        }`}
                  style={{ textTransform: "capitalize" }}
                >
                  {user.permanentAddress?.[field] || "-"}
                </div>

              </div>
            ))}
          </div>

          <h6 className="fw-bold text-primary mt-4 mb-0">Bank Details</h6>
          <div className="row g-3 mt-0">
            {["bankName", "accountNumber", "ifscCode"].map((field) => (
              <div key={field} className="col-md-6">

                <label className="form-label text-primary">
                  {field === "bankName"
                    ? "Bank Name"
                    : field === "accountNumber"
                    ? "Account Number"
                    : "IFSC Code"}
                </label>

                <div  className={`form-control border-0 ${
                                    isEditing ? "bg-secondary-subtle text-muted" : "bg-light"
                                  }`}>
                  {user.bankDetails?.[field] || "-"}
                </div>

              </div>
            ))}
          </div>

          <h6 className="fw-bold text-primary mt-4 mb-0">PF & UAN Details</h6>

          <div className="row g-3 mt-0">
            {/* UAN Number */}
            <div className="col-md-6">
              <label className="form-label text-primary">UAN Number</label>

              <div className={`form-control border-0 ${
                                    isEditing ? "bg-secondary-subtle text-muted" : "bg-light"
                                  }`}>
                {user.bankDetails?.uanNumber || "-"}
              </div>
            </div>

            {/* PF Number */}
            <div className="col-md-6">
              <label className="form-label text-primary">PF Number</label>

              <div className={`form-control border-0 ${
                                    isEditing ? "bg-secondary-subtle text-muted" : "bg-light"
                                  }`}>
                {user.bankDetails?.pfNumber || "-"}
              </div>
            </div>
          </div>

          <h6 className="fw-bold text-primary mt-4 mb-0">Emergency Contacts</h6>
          {user.emergencyContacts?.map((contact, index) => (
            <div key={index} className="row g-3 mb-3 mt-0">

              {/* Relative Name */}
              <div className="col-md-6">
                <label className="form-label text-primary">Relative Name</label>
                <div  className={`form-control border-0 ${
                                    isEditing ? "bg-secondary-subtle text-muted" : "bg-light"
                                  }`}>
                  {contact.relativeName || "-"}
                </div>
              </div>

              {/* Contact Number */}
              <div className="col-md-6">
                <label className="form-label text-primary">Contact Number</label>
                <div  className={`form-control border-0 ${
                                    isEditing ? "bg-secondary-subtle text-muted" : "bg-light"
                                  }`}>
                  {contact.contactNumber || "-"}
                </div>
              </div>

              {/* Relation */}
              <div className="col-md-6">
                <label className="form-label text-primary">Relation</label>
                <div  className={`form-control border-0 ${
                                    isEditing ? "bg-secondary-subtle text-muted" : "bg-light"
                                  }`}>
                  {contact.relation || "-"}
                </div>
              </div>

            </div>
          ))}

            <h6 className="fw-bold text-primary mt-4 mb-0">Government Details</h6>

            <div className="row g-3 mb-3 mt-0">

              {/* PAN Number */}
              <div className="col-md-6">
                <label className="form-label text-primary">PAN Number</label>

                <div className={`form-control border-0 ${
                                      isEditing ? "bg-secondary-subtle text-muted" : "bg-light"
                                    }`}>
                  {user.panNumber || "-"}
                </div>
              </div>

              {/* Aadhaar Number */}
              <div className="col-md-6">
                <label className="form-label text-primary">Aadhaar Number</label>

                <div  className={`form-control border-0 ${
                                      isEditing ? "bg-secondary-subtle text-muted" : "bg-light"
                                    }`}>
                  {user.aadharNumber || "-"}
                </div>
              </div>

            </div>
                                  
          </>
        )}
      </div>

      {/* DOCUMENTS */}
     <h6 className="fw-bold text-primary mt-4">Documents</h6>

      <div className="d-flex gap-4 flex-wrap">

        {/* PAN */}
        <div className="d-flex flex-column mb-3">
          <label className="form-label text-primary">PAN Card</label>

          {isEditing ? (
            <input
              type="file"
              name="panCardPdf"
              accept=".jpg,.jpeg,.png,application/pdf"
              onChange={(e) => setPanPdf(e.target.files[0])}
            />
          ) : !user.panCardPdf ? (
            <div>-</div>
          ) : (
            <a
              href={`http://localhost:5000/uploads/${user.panCardPdf}`}
              target="_blank"
              rel="noreferrer"
            >
              {user.panCardPdf.endsWith(".pdf") ? (
                <img src="/pdfimg.png" alt="PDF" style={{ width: "50px" }} />
              ) : (
                <img src="/jpgimg.jpeg" alt="Image" style={{ width: "50px" }} />
              )}
            </a>
          )}
        </div>

        {/* AADHAAR */}
        <div className="d-flex flex-column mb-3">
          <label className="form-label text-primary">Aadhaar Card</label>

          {isEditing ? (
            <input
              type="file"
              name="aadharCardPdf"
              accept=".jpg,.jpeg,.png,application/pdf"
              onChange={(e) => setAadharPdf(e.target.files[0])}
            />
          ) : !user.aadharCardPdf ? (
            <div>-</div>
          ) : (
            <a
              href={`http://localhost:5000/uploads/${user.aadharCardPdf}`}
              target="_blank"
              rel="noreferrer"
            >
              {user.aadharCardPdf.endsWith(".pdf") ? (
                <img src="/pdfimg.png" alt="PDF" style={{ width: "50px" }} />
              ) : (
                <img src="/jpgimg.jpeg" alt="Image" style={{ width: "50px" }} />
              )}
            </a>
          )}
        </div>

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
}

export default MyProfile;