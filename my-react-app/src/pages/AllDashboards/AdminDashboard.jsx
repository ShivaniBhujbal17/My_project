import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Navigate } from "react-router-dom";
import SetOfficeLocation from "../OnlyForAdmin/SetOfficeLocation";
import HolidaysPage from "../holidaysEvents/HolidaysPage";
import HolidaysForm from "../holidaysEvents/HolidaysForm";
import EventsForm from "../holidaysEvents/EventsForm";
import EventsPage from "../holidaysEvents/EventsPage";
import EventCard from "../OnlyForAdmin/EventCard";
import HolidayCard from "../OnlyForAdmin/HolidayCard";
import PollCard from "../OnlyForAdmin/PollCard";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

import { Bar, Pie } from "react-chartjs-2";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  ArcElement,
  Tooltip,
  Legend
);
function AdminDashboard() {
  const { role, username, id } = useParams();
  const token = localStorage.getItem("token");

  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 🔐 Prevent non-admin access
  if (role !== "admin") {
    return <Navigate to="/login" />;
  }

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await axios.get("http://localhost:5000/employees", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEmployees(res.data);
    } catch (err) {
      setError("Failed to fetch employees");
    } finally {
      setLoading(false);
    }
  };

  // 📊 Attendance Data
const attendanceData = {
  labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  datasets: [
    {
      label: "Present",
      data: [80, 90, 85, 88, 92, 70],
      backgroundColor: "#4CAF50",
    },
    {
      label: "Absent",
      data: [20, 10, 15, 12, 8, 30],
      backgroundColor: "#FF6384",
    },
    {
      label: "On Leave",
      data: [5, 8, 6, 7, 5, 10],
      backgroundColor: "#FFCE56",
    },
  ],
};

// 🥧 Department Data
const departmentData = {
  labels: ["IT", "HR", "Sales", "Marketing"],
  datasets: [
    {
      data: [40, 20, 25, 15],
      backgroundColor: [
        "#36A2EB",
        "#4CAF50",
        "#FF6384",
        "#FFCE56",
      ],
    },
  ],
};

  const recentEmployees = [
  {
    _id: "1",
    name: "Rahul Sharma",
    designation: "Software Engineer",
    department: "IT",
    doj: new Date(2026, 2, 10),
  },
  {
    _id: "2",
    name: "Priya Patil",
    designation: "HR Executive",
    department: "HR",
    doj: new Date(2026, 2, 12),
  },
  {
    _id: "3",
    name: "Amit Joshi",
    designation: "Accountant",
    department: "Finance",
    doj: new Date(2026, 2, 15),
  },
];

const staticRequests = [
  {
    employee: { name: "Rahul Sharma" },
    type: "Leave",
    leaveType: "Sick Leave",
    appliedAt: new Date(2026, 2, 14),
    status: "Pending",
  },
  {
    employee: { name: "Priya Patil" },
    type: "Regularization",
    appliedAt: new Date(2026, 2, 13),
    regularizationRequest: { status: "Pending" },
  },
  {
    employee: { name: "Amit Joshi" },
    type: "Leave",
    leaveType: "Casual Leave",
    appliedAt: new Date(2026, 2, 12),
    status: "Pending",
  },
];
const boxStyle = (bg) => ({
  backgroundColor: bg,
  padding: "10px",
  minWidth: "75px",
  minHeight: "75px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});

const countStyle = {
  fontSize: "40px",
  margin: 0,
};

const textStyle = {
  fontSize: "20px",
  color: "#3A5FBE",
};
  return (
    <div className="container-fluid pt-1 px-3" style={{ marginTop: "-25px" , backgroundColor: "#f8f9fa"}}>

      {/* 🔥 Welcome Section 
      <div className="mb-4">
        <h2>Welcome, {decodeURIComponent(username)}</h2>
        <p className="text-muted">Admin ID: {id}</p>
      </div>
*/}
      {/* 🔥 Dashboard Stats */}
    <div className="row g-2 align-items-stretch mt-2">
  
  {/* Left Section (4 Cards) */}
      <div className="col-md-8">
        <div className="row g-2">

          {/* Total Employees */}
          <div className="col-md-6 mt-3">
            <div className="card shadow-sm h-100">
              <div className="card-body d-flex justify-content-between align-items-center">

                <div style={boxStyle("#D7F5E4")}>
                  <h4 className="text-success mb-0" style={countStyle}>
                    {employees.length}
                  </h4>
                </div>

                <p className="mb-0 fw-semibold textStyle">
                  <span className="ms-3 d-inline-block">Total</span><br />
                  Employees
                </p>

                <button className="btn btn-sm custom-outline-btn">View</button>
              </div>
            </div>
          </div>

          {/* Active Employees */}
          <div className="col-md-6 mt-3">
            <div className="card shadow-sm h-100">
              <div className="card-body d-flex justify-content-between align-items-center">

                <div style={boxStyle("#D7F5E4")}>
                  <h4 className="text-success mb-0" style={countStyle}>
                    {employees.filter(emp => emp.isActive !== false).length}
                  </h4>
                </div>

                <p className="mb-0 fw-semibold textStyle">
                  <span className="ms-3 d-inline-block">Active</span><br />
                  Employees
                </p>

                <button className="btn btn-sm custom-outline-btn">View</button>
              </div>
            </div>
          </div>

          {/* Departments */}
          <div className="col-md-6 mt-3">
            <div className="card shadow-sm h-100">
              <div className="card-body d-flex justify-content-between align-items-center">

                <div style={boxStyle("#FFE493")}>
                  <h4 className="text-success mb-0" style={countStyle}>--</h4>
                </div>

                <p className="mb-0 fw-semibold textStyle">
                  <span className="ms-3 d-inline-block">Total</span><br />
                  Departments
                </p>

                <button className="btn btn-sm custom-outline-btn">View</button>
              </div>
            </div>
          </div>

          {/* On Leave */}
          <div className="col-md-6 mt-3">
            <div className="card shadow-sm h-100">
              <div className="card-body d-flex justify-content-between align-items-center">

                <div style={boxStyle("#FFB3B3")}>
                  <h4 className="text-success mb-0" style={countStyle}>4</h4>
                </div>

                <p className="mb-0 fw-semibold textStyle">
                  <span className="ms-3 d-inline-block">Employees</span><br />
                  On Leave
                </p>

                <button className="btn btn-sm custom-outline-btn">View</button>
              </div>
            </div>
          </div>

        </div>
      </div>

  {/* Right Section (Optional - like Holidays card) */}
      <div className="col-md-4 mt-3">
        <HolidayCard />
      </div>

  </div>

    <div className="row g-2 mt-3">
         {/* Attendance Overview */}
      <div className="col-md-4">
        <div className="card shadow-sm h-100">
          
          <div className="card-header bg-white border-0 d-flex justify-content-between align-items-center">
            <h6 className="mb-0 fw-semibold" style={{ color: "#3A5FBE" }}>
              Attendance Overview
            </h6>
          </div>

          <div className="card-body">
            <div style={{ height: "200px" }}>
              <Bar
                data={attendanceData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      position: "top",
                      labels: {
                        boxWidth: 12,
                        padding: 15,
                      },
                    },
                  },
                  scales: {
                    y: {
                      beginAtZero: true,
                      ticks: {
                        stepSize: 20,
                      },
                    },
                  },
                }}
              />
            </div>
          </div>

        </div>
      </div>

  {/* Department Wise */}
      <div  className="col-md-4">
        <div className="card shadow-sm h-100">

          <div className="card-header bg-white border-0">
            <h6 className="mb-0 fw-semibold" style={{ color: "#3A5FBE" }}>
              Department-wise Employees
            </h6>
          </div>

          <div className="card-body d-flex flex-column align-items-center justify-content-center">

            <div style={{ width: "260px", height: "200px" }}>
              <Pie
                data={departmentData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      position: "bottom",
                      labels: {
                        boxWidth: 12,
                        padding: 15,
                      },
                    },
                  },
                }}
              />
            </div>

          </div>

        </div>
      </div>
        <div className="col-md-4">
            <EventCard />
        </div>
    </div>


      {/* 🔥 Employee Table 
      <div className="card shadow-sm p-3">
        <h4 className="mb-3">Employee List</h4>

        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p className="text-danger">{error}</p>
        ) : employees.length === 0 ? (
          <p>No employees found.</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-striped table-hover">
              <thead className="table-dark">
                <tr>
                  <th>#</th>
                  <th>Employee ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp, index) => (
                  <tr key={emp._id}>
                    <td>{index + 1}</td>
                    <td>{emp.employeeId}</td>
                    <td>{emp.name}</td>
                    <td>{emp.email}</td>
                    <td>{emp.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
*/}

        <div className="row g-2 mt-3">
          <div className="col-md-4">
              <div className="card shadow-sm h-100">
                <div className="card-header d-flex justify-content-between align-items-center" style={{ backgroundColor: "#fff" }}>
                  <h6 className="mb-0" style={{ color: "#3A5FBE" }}>
                    Recent Employee Registration
                  </h6>
                  <button className="btn btn-sm custom-outline-btn">
                    View All
                  </button>
                </div>

                <div className="card-body p-0">
                  <div className="table-responsive">
                    <table className="table table-hover mb-0">
                     <thead style={{ backgroundColor: "#fff" }}>
                        <tr>
                          <th style={{ fontWeight: "600", fontSize: "14px" }}>Name</th>
                         <th style={{ fontWeight: "600", fontSize: "14px" }}>Position</th>
                          <th style={{ fontWeight: "600", fontSize: "14px" }}>Department</th>
                         <th style={{ fontWeight: "600", fontSize: "14px" }}>DOJ</th>
                        </tr>
                      </thead>

                      <tbody>
                        {recentEmployees.map((emp) => (
                          <tr key={emp._id}>
                            <td className="text-capitalize">{emp.name}</td>
                            <td>{emp.designation}</td>
                            <td>{emp.department}</td>
                            <td>
                              {emp.doj.toLocaleDateString("en-GB", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              })}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
                </div>

                <div className="col-md-4">
              <div className="card shadow-sm h-100">
                <div className="card-header d-flex justify-content-between align-items-center" style={{ backgroundColor: "#fff" }}>
                  <h6 className="mb-0" style={{ color: "#3A5FBE" }}>
                    Leave & Regularization Requests
                  </h6>
                  <button className="btn btn-sm custom-outline-btn">
                    View All
                  </button>
                </div>

                <div className="card-body p-0">
                  <div className="table-responsive">
                    <table className="table table-hover mb-0">
                      <thead style={{ backgroundColor: "#fff" }}>
                        <tr>
                           <th style={{ fontWeight: "600", fontSize: "14px" }}>Employee</th>
                           <th style={{ fontWeight: "600", fontSize: "14px" }}>Type</th>
                           <th style={{ fontWeight: "600", fontSize: "14px" }}>Date</th>
                           <th style={{ fontWeight: "600", fontSize: "14px" }}>Status</th>
                        </tr>
                      </thead>

                      <tbody>
                        {staticRequests.map((req, index) => {
                          const type = req.type;
                          const status =
                            type === "Leave"
                              ? req.status
                              : req.regularizationRequest?.status;

                          const displayStatus =
                            status.charAt(0).toUpperCase() + status.slice(1);

                          return (
                            <tr key={index}>
                              <td className="text-capitalize">
                                {req.employee?.name}
                              </td>

                              <td>
                                {type === "Leave"
                                  ? req.leaveType
                                  : "Regularization"}
                              </td>

                              <td>
                                {req.appliedAt.toLocaleDateString("en-GB", {
                                  day: "2-digit",
                                  month: "short",
                                  year: "numeric",
                                })}
                              </td>

                              <td>
                                <span
                                  className="badge text-dark"
                                  style={{
                                    backgroundColor:
                                      displayStatus === "Approved"
                                        ? "#d1f2dd"
                                        : displayStatus === "Rejected"
                                        ? "#f8d7da"
                                        : "#FFE493",
                                  }}
                                >
                                  {displayStatus}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
                </div>
                <div className="col-md-4">
                <PollCard />
              </div>


</div>
{/* 
<SetOfficeLocation/>*/}
{/* <HolidaysForm/>
<HolidaysPage/>
<EventsForm/>
<EventsPage/> */}
    </div>
  );
}

export default AdminDashboard;
