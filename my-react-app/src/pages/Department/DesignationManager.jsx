import React, { useEffect, useState } from "react";
import axios from "axios";

function DesignationManager({departments, setDepartments }) {
//   const [departments, setDepartments] = useState([]);
   const [designations, setDesignations] = useState([]);
  const [selectedDept, setSelectedDept] = useState("");
  const [designationName, setDesignationName] = useState("");

  const token = localStorage.getItem("token");


//   const fetchDesignations = async (deptId) => {
//     const res = await axios.get(
//       `http://localhost:5000/designations/${deptId}`,
//       {
//         headers: { Authorization: `Bearer ${token}` },
//       }
//     );
//     setDesignations(res.data);
//   };

const handleAddDesignation = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post(
      "http://localhost:5000/designations",
      {
        name: designationName,
        departmentId: selectedDept,
      },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    const newDesignation = res.data.designation;

    // 🔥 Update parent departments state
    setDepartments((prevDepartments) =>
      prevDepartments.map((dept) =>
        dept._id === selectedDept
          ? {
              ...dept,
              designations: [
                ...(dept.designations || []),
                newDesignation,
              ],
            }
          : dept
      )
    );

    setDesignationName("");

  } catch (err) {
    console.error(err);
    alert("Error adding designation");
  }
};

//   const handleAddDesignation = async (e) => {
//     e.preventDefault();

//     await axios.post(
//       "http://localhost:5000/designations",
//       {
//         name: designationName,
//         departmentId: selectedDept,
//       },
//       {
//         headers: { Authorization: `Bearer ${token}` },
//       }
//     );

//     alert("Designation added successfully");
    
//     setDesignationName("");
//     fetchDesignations(selectedDept);
//   };

// const handleAddDesignation = async (e) => {
//   e.preventDefault();

//   try {
//     const res = await axios.post(
//       "http://localhost:5000/designations",
//       {
//         name: designationName,
//         departmentId: selectedDept,
//       },
//       {
//         headers: { Authorization: `Bearer ${token}` },
//       }
//     );

//     alert("Designation added successfully");

//     // ✅ Instant UI update
//     setDesignations((prev) => [
//       ...prev,
//       res.data.designation,
//     ]);

//     setDesignationName("");

//   } catch (err) {
//     console.error(err);
//     alert("Error adding designation");
//   }
// };

  return (
    <div className="card p-3 mt-4">
      <h5>Manage Designations</h5>

      <select
        className="form-control mb-2"
        value={selectedDept}
onChange={(e) => {
  setSelectedDept(e.target.value);
}}

      >
        <option value="">Select Department</option>
        {departments.map((dept) => (
          <option key={dept._id} value={dept._id}>
            {dept.name}
          </option>
        ))}
      </select>

      {selectedDept && (
        <>
          <form onSubmit={handleAddDesignation}>
            <input
              type="text"
              placeholder="Designation Name"
              className="form-control mb-2"
              value={designationName}
              onChange={(e) =>
                setDesignationName(e.target.value)
              }
              required
            />
            <button className="btn btn-primary btn-sm">
              Add Designation
            </button>
          </form>

          <ul className="list-group mt-3">
            {designations.map((d) => (
              <li key={d._id} className="list-group-item">
                {d.name}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default DesignationManager;
