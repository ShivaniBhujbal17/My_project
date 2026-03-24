// // import { useEffect, useState } from "react";
// // import axios from "axios";

// // function EmployeeDashboard() {
// //   const [profile, setProfile] = useState(null);

// //   useEffect(() => {
// //     fetchProfile();
// //   }, []);

// //   const fetchProfile = async () => {
// //     const token = localStorage.getItem("token");

// //     const res = await axios.get(
// //       "http://localhost:5000/employee/profile",
// //       {
// //         headers: {
// //           Authorization: `Bearer ${token}`
// //         }
// //       }
// //     );

// //     setProfile(res.data);
// //   };
// // console.log(profile)
// //   return (
// //     <div>
// //       <h2>Employee Dashboard</h2>

// //       {profile && (
// //         <>
// //           <p>Name: {profile.name}</p>
// //           <p>Email: {profile.email}</p>
// //           <p>Employee ID: {profile.employeeId}</p>
// //         </>
// //       )}
// //     </div>
// //   );
// // }

// // export default EmployeeDashboard;



// import { useEffect, useState } from "react";
// import axios from "axios";

// function EmployeeDashboard() {
//   const [profile, setProfile] = useState(null);

//   useEffect(() => {
//     fetchProfile();
//   }, []);

//   const fetchProfile = async () => {
//     try {
//       const token = localStorage.getItem("token");
//       const res = await axios.get("http://localhost:5000/employee/profile", {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setProfile(res.data);
//     } catch (err) {
//       console.error("Error fetching profile:", err);
//     }
//   };

//   if (!profile) return <p>Loading...</p>;

//   return (
//     <div className="container mt-4">
//       <h2>Employee Dashboard</h2>

//       <h4>Basic Info</h4>
//       <p><strong>Name:</strong> {profile.name}</p>
//       <p><strong>Email:</strong> {profile.email}</p>
//       <p><strong>Employee ID:</strong> {profile.employeeId}</p>
//       <p><strong>Role:</strong> {profile.role}</p>
//       <p><strong>Contact:</strong> {profile.contact}</p>
//       <p><strong>Gender:</strong> {profile.gender}</p>
//       <p><strong>Date of Birth:</strong> {new Date(profile.dob).toLocaleDateString()}</p>
//       <p><strong>Marital Status:</strong> {profile.maritalStatus}</p>
//       <p><strong>Date of Joining:</strong> {new Date(profile.dateOfJoining).toLocaleDateString()}</p>
//       <p><strong>Department:</strong> {profile.department?.name}</p>
//       <p><strong>Designation:</strong> {profile.designation?.name}</p>
//       <p><strong>Salary:</strong> {profile.salary} ({profile.salaryType})</p>

//       <h4>Addresses</h4>
//       <p><strong>Permanent:</strong> {profile.permanentAddress.street}, {profile.permanentAddress.city}, {profile.permanentAddress.state}, {profile.permanentAddress.country} - {profile.permanentAddress.pincode}</p>
//       <p><strong>Current:</strong> {profile.currentAddress.street}, {profile.currentAddress.city}, {profile.currentAddress.state}, {profile.currentAddress.country} - {profile.currentAddress.pincode}</p>

//       <h4>Emergency Contacts</h4>
//       {profile.emergencyContacts.map((contact, index) => (
//         <p key={index}>
//           {contact.relativeName} ({contact.relation}) - {contact.contactNumber}
//         </p>
//       ))}

//       <h4>Bank Details</h4>
//       <p><strong>Bank Name:</strong> {profile.bankDetails.bankName}</p>
//       <p><strong>Account Number:</strong> {profile.bankDetails.accountNumber}</p>
//       <p><strong>IFSC:</strong> {profile.bankDetails.ifscCode}</p>
//       <p><strong>PF Number:</strong> {profile.bankDetails.pfNumber}</p>
//       <p><strong>UAN:</strong> {profile.bankDetails.uanNumber}</p>

//       <h4>Documents</h4>
//       <p>
//         <strong>PAN Number:</strong> {profile.panNumber} <br />
//         <strong>PAN PDF:</strong> {profile.panCardPdf ? <a href={`http://localhost:5000/uploads/${profile.panCardPdf}`} target="_blank" rel="noopener noreferrer">{profile.panCardPdf}</a> : "N/A"}
//       </p>
//       <p>
//         <strong>Aadhar Number:</strong> {profile.aadharNumber} <br />
//         <strong>Aadhar PDF:</strong> {profile.aadharCardPdf ? <a href={`http://localhost:5000/uploads/${profile.aadharCardPdf}`} target="_blank" rel="noopener noreferrer">{profile.aadharCardPdf}</a> : "N/A"}
//       </p>
//       <p>
//   <strong>Profile Image:</strong><br />
//   {profile.image ? (
//     <img 
//       src={`http://localhost:5000/uploads/${profile.image}`} 
//       alt={profile.name} 
//       style={{ width: "150px", height: "150px", objectFit: "cover", borderRadius: "10px", marginTop: "5px" }}
//     />
//   ) : (
//     "N/A"
//   )}
// </p>


//       <p><strong>Account Created:</strong> {new Date(profile.createdAt).toLocaleString()}</p>
//       <p><strong>Last Updated:</strong> {new Date(profile.updatedAt).toLocaleString()}</p>
//     </div>
//   );
// }

// export default EmployeeDashboard;


import React from 'react'
import EmployeeCheckinCheckout from '../EmployeeDashboard/EmployeeCheckinCheckout'
import HolidaysPage from '../holidaysEvents/HolidaysPage'
import HolidaysForm from '../holidaysEvents/HolidaysForm'
import EventsPage from '../holidaysEvents/EventsPage'
import QuickApplyLeave from '../EmployeeDashboard/QuickApplyLeave'
import EventCard from "../OnlyForAdmin/EventCard";
import HolidayCard from "../OnlyForAdmin/HolidayCard";
import MyAttendenceCalendar from '../MyAttendenceCalendar'
const EmployeeDashboard = () => {
  return (
    <div  className="container-fluid pt-1 px-3"
        style={{ marginTop: "-25px", backgroundColor: "#f5f7fb" }}>
           <div className="row">
            <div className="col-md-8 mb-3 mt-2">
              <div
                className="card shadow-sm p-4 h-100 border-0"
                style={{ borderRadius: "12px" }}
              >
                <div className="row align-items-center">

                  {/* Left: Attendance Info */}
                  <div className="col-md-6 text-center text-md-start">
                    <h6
                      style={{
                        fontSize: "25px",
                        color: "#3A5FBE",
                        fontWeight: "600",
                        marginBottom: "15px",
                      }}
                    >
                      Today's Attendance
                    </h6>

                    <div className="ms-lg-5 ms-0 text-center text-md-start">
                      <p className="mb-1 text-success">
                        ✔ Checked in at 9:30 AM

                        <span
                          className="text-danger d-block mt-1"
                          style={{ fontSize: "16px" }}
                        >
                          ✔ Checked out at 6:30 PM
                        </span>
                      </p>

                      <p
                        className="mb-1"
                        style={{
                          color: "#3A5FBE",
                          fontSize: "15px",
                          fontWeight: "400",
                        }}
                      >
                        <strong>Total Hours:</strong> 9h 0m
                      </p>
                    </div>

                    {/* WFO/WFH Toggle */}
                    <div className="d-flex flex-row gap-5 justify-content-center justify-content-md-start align-items-center ms-lg-5 ms-0 mt-3">
                      <div className="form-check form-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={true}
                          disabled
                        />
                        <label className="form-check-label ms-2">WFO</label>
                      </div>

                      <div className="form-check form-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={false}
                          disabled
                        />
                        <label className="form-check-label ms-2">WFH</label>
                      </div>
                    </div>

                    <hr style={{ width: "100%", margin: "10px 0", opacity: "0.2" }} />

                    {/* Buttons */}
                    <div className="mt-3 d-flex flex-row gap-2 justify-content-center justify-content-md-start align-items-center ms-lg-5 ms-0">
                      <button className="btn btn-secondary px-4" disabled>
                        Check-In
                      </button>
                      <button className="btn btn-danger px-4" disabled>
                        Check-Out
                      </button>
                    </div>
                  </div>

                  {/* Right Section */}
                  <div className="col-md-6" style={{ paddingTop: "10px" }}>
                    <div
                      className="mt-2"
                      style={{
                        backgroundColor: "#fff",
                        color: "#3A5FBE",
                        padding: "10px",
                        textAlign: "center",
                        borderRadius: "25px",
                        border: "1px solid #3A5FBE",
                      }}
                    >
                      <strong>Status:</strong> Active
                    </div>

                    {/* Location */}
                    <div
                      className="d-flex align-items-center"
                      style={{ paddingTop: "15px", gap: "20px" }}
                    >
                      <p style={{ marginBottom: 0, display: "flex" }}>
                        <strong style={{ whiteSpace: "nowrap", color: "#3A5FBE" }}>
                          Office Location:
                        </strong>
                        <span style={{ marginLeft: "5px" }}>
                          Pune, Maharashtra, India
                        </span>
                      </p>
                    </div>

                    {/* Button */}
                    <div className="d-flex justify-content-center mt-3">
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
                            border-color: #3A5FBE !important;
                          }
                        `}
                      </style>

                      <button
                        className="btn btn-sm custom-outline-btn me-2"
                        style={{
                          whiteSpace: "nowrap",
                          height: "31px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        See Location
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-3 mt-2">
              <div
                className="card shadow-sm p-4 border-0 h-100"
                style={{ borderRadius: "12px", minHeight: "260px" }}
              >
                <div className="row align-items-center">
                  <div className="col-md-12">

                    {/* Header */}
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <h6
                        style={{
                          fontSize: "25px",
                          color: "#3A5FBE",
                          fontWeight: 600,
                          margin: 0,
                        }}
                      >
                        Break
                      </h6>

                      {/* Static Icon */}
                      <i
                        className="bi bi-cup-hot"
                        style={{
                          fontSize: "28px",
                          color: "#3A5FBE",
                          opacity: 0.35,
                        }}
                      ></i>
                    </div>

                    <hr style={{ width: "100%", margin: "10px 0", opacity: "0.2" }} />

                    <div className="ms-0">

                      {/* Break Type */}
                      <div className="d-flex align-items-center gap-2 mb-2">
                        <span
                          style={{
                            minWidth: "80px",
                            color: "#3A5FBE",
                            fontWeight: "600",
                            fontSize: "18px",
                          }}
                        >
                          Type :
                        </span>

                        <select
                          className="form-select form-select-sm"
                          style={{ maxWidth: "200px" }}
                          value="Tea"
                          disabled
                        >
                          <option>Tea</option>
                          <option>Lunch</option>
                          <option>Personal</option>
                          <option>Other</option>
                        </select>
                      </div>

                      {/* Reason (static example) */}
                      <div className="d-flex align-items-center mb-2">
                        <span
                          style={{
                            minWidth: "88px",
                            color: "#3A5FBE",
                            fontWeight: "600",
                            fontSize: "18px",
                          }}
                        >
                          Reason :
                        </span>

                        <input
                          type="text"
                          className="form-control form-control-sm"
                          style={{ maxWidth: "200px" }}
                          value="Quick refresh"
                          disabled
                        />
                      </div>

                      {/* Break Timer */}
                      <div className="d-flex align-items-center mb-2">
                        <span
                          style={{
                            minWidth: "89px",
                            color: "#3A5FBE",
                            fontWeight: "600",
                            fontSize: "18px",
                          }}
                        >
                          Time :
                        </span>

                        <span
                          style={{
                            fontSize: "18px",
                            fontWeight: "500",
                            color: "#dc3545",
                          }}
                        >
                          00:15
                        </span>
                      </div>

                      {/* Total Break */}
                      <div className="d-flex align-items-center mt-1">
                        <span
                          style={{
                            minWidth: "120px",
                            color: "#3A5FBE",
                            fontWeight: "600",
                            fontSize: "18px",
                          }}
                        >
                          Total Hours :
                        </span>

                        <span
                          style={{
                            fontSize: "18px",
                            fontWeight: "600",
                            color: "#3A5FBE",
                          }}
                        >
                          00:45
                        </span>
                      </div>

                      <hr style={{ width: "100%", margin: "10px 0", opacity: "0.2" }} />

                      {/* Buttons */}
                      <div className="d-flex gap-2 mt-3">
                        <button
                          className="btn btn-outline-success"
                          style={{ minWidth: 90, height: 35 }}
                          disabled
                        >
                          Start Break
                        </button>

                        <button
                          className="btn btn-outline-danger"
                          style={{ minWidth: 90, height: 35 }}
                          disabled
                        >
                          End Break
                        </button>
                      </div>

                    </div>
                  </div>
                </div>
              </div>
            </div>
             <div className="col-md-8 mt-2">
                <div className="row">
                  <div className="col-md-6">
                      {/* Leave Balance Card */}
                      <div className="card shadow-sm border-0 mb-2">
                        <div className="card-body d-flex justify-content-between align-items-center">

                          {/* Left Content */}
                          <div style={{ color: "#3A5FBE", fontSize: "25px" }}>
                            <h6 className="mb-2 ms-2" style={{ fontSize: "25px" }}>
                              Leave Balance
                            </h6>

                            <p
                              className="mb-1 ms-2"
                              style={{ fontSize: "18px", fontWeight: 500 }}
                            >
                              8 Casual
                            </p>

                            <p
                              className="mb-0 ms-2"
                              style={{ fontSize: "18px", fontWeight: 500 }}
                            >
                              5 Sick
                            </p>
                          </div>

                          {/* Right Icon */}
                          <div
                            className="d-flex justify-content-center align-items-center"
                            style={{ width: "70px", height: "70px" }}
                          >
                            <i
                              className="bi bi-file-earmark-text-fill"
                              style={{ color: "#3A5FBE", fontSize: "50px" }}
                            ></i>
                          </div>
                        </div>
                      </div>

                      {/* Pending Request Card */}
                      <div className="mt-4">
                        <div className="card shadow-sm border-0 mb-2">
                          <div className="card-body d-flex justify-content-between align-items-center">

                            {/* Left Content */}
                            <div style={{ color: "#3A5FBE", fontSize: "25px" }}>
                              <h6 className="mb-2 ms-2" style={{ fontSize: "25px" }}>
                                Pending Request
                              </h6>

                              <p
                                className="mb-1 ms-2"
                                style={{
                                  fontSize: "18px",
                                  fontWeight: 500,
                                  cursor: "pointer",
                                }}
                              >
                                2 : Leave
                              </p>

                              <p
                                className="mb-0 ms-2"
                                style={{
                                  fontSize: "18px",
                                  fontWeight: 500,
                                  cursor: "pointer",
                                }}
                              >
                                1 : Regularization
                              </p>
                            </div>

                            {/* Right Icon */}
                            <div
                              className="d-flex justify-content-center align-items-center"
                              style={{ width: "70px", height: "70px" }}
                            >
                              <i
                                className="bi bi-stopwatch"
                                style={{ color: "#3A5FBE", fontSize: "50px" }}
                              ></i>
                            </div>

                          </div>
                        </div>
                      </div>
                    </div>
                  {/* Quick apply leave */}
                  <div className="col-md-6 " style={{ height: "280px" }}>
                    <QuickApplyLeave   />
                  </div>

                </div>
                <div className="row mt-3">
                  <div className="col-md-6 mb-2">
                    {" "}
                    <EventCard />
                  </div>
                  <div className="col-md-6 mb-2">
                    <HolidayCard />
                  </div>
                </div>
              </div>
<div className="col-md-4 mb-2 mt-3 mt-md-0">
            <div
              className="w-100"
              style={{
                minHeight: "530px",
                height: "530px",
                display: "flex",
              }}
            >
              <MyAttendenceCalendar  />
            </div>
          </div>
        
              
           </div>
     {/*  <EmployeeCheckinCheckout/>*/}
      {/* <HolidaysPage/>
      <EventsPage/> */}
     
    </div>
  )
}

export default EmployeeDashboard
