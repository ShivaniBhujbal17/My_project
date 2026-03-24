import React, { useEffect, useState } from "react";
import axios from "axios";
import AddEmployee from "../Registraion/AddEmployee";
import { useNavigate } from "react-router-dom";

function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [showDeleted, setShowDeleted] = useState(false); // toggle for old employees
const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchEmployees();
  }, []);

  // 🔹 Fetch Employees (all employees, filter later)
  const fetchEmployees = async () => {
    if (!token) {
      setError("No token found. Please login.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/employees", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setEmployees(res.data);
      setError("");
    } catch (err) {
      console.error("Fetch error:", err.response?.data || err.message);
      setError("Failed to fetch employees.");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Search Filter + showDeleted toggle
  useEffect(() => {
    const filtered = employees
      .filter(emp => showDeleted ? emp.isDeleted : !emp.isDeleted)
      .filter(
        emp =>
          emp.name?.toLowerCase().includes(search.toLowerCase()) ||
          emp.email?.toLowerCase().includes(search.toLowerCase()) ||
          emp.employeeId?.toLowerCase().includes(search.toLowerCase())
      );
    setFilteredEmployees(filtered);
  }, [search, employees, showDeleted]);

  // 🔹 Soft Delete Employee
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );
    if (!confirmDelete) return;

    try {
      await axios.patch(
        `http://localhost:5000/delete-employee/${id}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Employee soft deleted successfully");
      fetchEmployees();
    } catch (err) {
      console.error("Delete error:", err.response?.data || err.message);
      alert("Error deleting employee.");
    }
  };

  // 🔹 Permanent Delete Employee
  const handlePermanentDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to permanently delete this employee? This action cannot be undone."
    );
    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://localhost:5000/permanent-delete-employee/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Employee permanently deleted");
      fetchEmployees();
    } catch (err) {
      console.error("Permanent delete error:", err.response?.data || err.message);
      alert("Error permanently deleting employee.");
    }
  };
console.log("data",filteredEmployees)
  return (
    <div className="container-fluid mt-4">
      {/* Add Employee Form */}
      <AddEmployee fetchEmployees={fetchEmployees} />

      <div className="card shadow-sm p-4 mt-4">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4>Employee List</h4>
          <div className="d-flex align-items-center">
            <input
              type="text"
              placeholder="Search by name, email, ID..."
              className="form-control me-2"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button
              className="btn btn-outline-secondary btn-sm"
              onClick={() => setShowDeleted(!showDeleted)}
            >
              {showDeleted ? "Show Active Employees" : "Show Old Employees"}
            </button>
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <p>Loading employees...</p>
        ) : error ? (
          <p className="text-danger">{error}</p>
        ) : filteredEmployees.length === 0 ? (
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
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredEmployees.map((emp, index) => (
                  <tr key={emp._id} className={emp.isDeleted ? "table-secondary" : ""}>
                    <td>{index + 1}</td>
                    <td>{emp.employeeId || "-"}</td>
                    <td>{emp.name}</td>
                    <td>{emp.email}</td>
                    <td>{emp.role}</td>
                    <td>
                      {emp.isDeleted ? (
                        <span className="badge bg-warning">Deleted</span>
                      ) : emp.isActive !== false ? (
                        <span className="badge bg-success">Active</span>
                      ) : (
                        <span className="badge bg-danger">Inactive</span>
                      )}
                    </td>
                    <td>
                      {!emp.isDeleted && (
                        <button
                          className="btn btn-sm btn-outline-danger me-1"
                          onClick={() => handleDelete(emp._id)}
                        >
                          Delete
                        </button>
                      )}
                      {emp.isDeleted && (
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handlePermanentDelete(emp._id)}
                        >
                          Permanent Delete
                        </button>
                      )}
                         <button
  className="btn btn-sm btn-outline-primary me-1"
  onClick={() =>
  navigate(
    `/dashboard/admin/${localStorage.getItem("name")}/${localStorage.getItem("userId")}/employee/${emp._id}`
  )
}
>
  View
</button>
                    </td>
                 
                   
                  </tr>
                ))}

              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default EmployeeList;
