// // import React, { useEffect, useState } from "react";
// // import axios from "axios";

// // function DepartmentList() {
// //   const [departments, setDepartments] = useState([]);
// //   const token = localStorage.getItem("token");

// //   useEffect(() => {
// //     fetchDepartments();
// //   }, []);

// //   const fetchDepartments = async () => {
// //     try {
// //       const res = await axios.get(
// //         "http://localhost:5000/departments",
// //         {
// //           headers: { Authorization: `Bearer ${token}` },
// //         }
// //       );

// //       setDepartments(res.data);
// //     } catch (err) {
// //       console.error("Error fetching departments", err);
// //     }
// //   };

// //   return (
// //     <div className="card p-3 shadow-sm mt-3">
// //       <h5>Department List</h5>

// //       {departments.length === 0 ? (
// //         <p>No departments found</p>
// //       ) : (
// //         <ul className="list-group">
// //           {departments.map((dept) => (
// //             <li key={dept._id} className="list-group-item">
// //               <strong>{dept.name}</strong>
// //               <br />
// //               {dept.description}
// //             </li>
// //           ))}
// //         </ul>
// //       )}
// //     </div>
// //   );
// // }

// // export default DepartmentList;


// import React from "react";

// function DepartmentList({ departments }) {
//   return (
//     <div className="card p-3 shadow-sm mt-3">
//       <h5>Department List</h5>

//       {departments.length === 0 ? (
//         <p>No departments found</p>
//       ) : (
//         <ul className="list-group">
//           {departments.map((dept) => (
//             <li key={dept._id} className="list-group-item">
//               <strong>{dept.name}</strong>
//               <br />
//               {dept.description}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }

// export default DepartmentList;


import React from "react";
import axios from "axios";

function DepartmentList({ departments, fetchDepartments }) {
  const token = localStorage.getItem("token");
console.log("department",departments)
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this department?"))
      return;

    try {
      await axios.delete(
        `http://localhost:5000/departments/${id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert("Department deleted successfully");

      fetchDepartments(); // 🔥 Refresh list instantly
    } catch (err) {
      alert(err.response?.data?.message || "Error deleting department");
    }
  };

  return (
    <div className="card p-3 shadow-sm mt-3">
      <h5>Department List</h5>

      {/* {departments.length === 0 ? (
        <p>No departments found</p>
      ) : (
        <ul className="list-group">
          {departments.map((dept) => (
            <li
              key={dept._id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <div>
                <strong>{dept.name}</strong>
                <br />
                {dept.description}
              </div>

              <button
                className="btn btn-danger btn-sm"
                onClick={() => handleDelete(dept._id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )} */}

      <div className="card p-3 shadow-sm mt-3">
      <h5>Department List</h5>

      {departments.length === 0 ? (
        <p>No departments found</p>
      ) : (
        <table className="table table-bordered table-striped">
          <thead>
            <tr>
              <th>Department</th>
              <th>Description</th>
              <th>Designations</th>
            </tr>
          </thead>
          <tbody>
            {departments.map((dept) => (
              <tr key={dept._id}>
                <td>{dept.name}</td>
                <td>{dept.description}</td>
                <td>
                  {dept.designations && dept.designations.length > 0 ? (
                    dept.designations.map((des) => (
                      <span
                        key={des._id}
                        className="badge bg-primary me-1"
                      >
                        {des.name}
                      </span>
                    ))
                  ) : (
                    <span className="text-muted">
                      No Designations
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
    </div>
  );
}

export default DepartmentList;
