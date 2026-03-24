// import React, { useState } from "react";
// import axios from "axios";
// import DepartmentList from "./DepartmentList";

// function Department() {
//   const [name, setName] = useState("");
//   const [description, setDescription] = useState("");

//   const token = localStorage.getItem("token");

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       await axios.post(
//         "http://localhost:5000/create-department",
//         { name, description },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );

//       alert("Department created successfully");

//       setName("");
//       setDescription("");

//     //   if (fetchDepartments) {
//     //     fetchDepartments();
//     //   }
//     } catch (err) {
//       console.log("Error:", err);
//       alert(err.response?.data?.message || "Error creating department");
//     }
//   };

//   return (
//     <div className="card p-3 shadow-sm">
//       <h5>Create Department</h5>

//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           placeholder="Department Name"
//           className="form-control mb-2"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           required
//         />

//         <textarea
//           placeholder="Description"
//           className="form-control mb-2"
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//         />

//         <button type="submit" className="btn btn-primary btn-sm">
//           Create
//         </button>
//       </form>

//       <DepartmentList />
//     </div>
//   );
// }

// export default Department;


import React, { useEffect, useState } from "react";
import axios from "axios";
import DepartmentList from "./DepartmentList";
import DesignationManager from "./DesignationManager";

function Department() {
    const [departments, setDepartments] = useState([]);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");

    const token = localStorage.getItem("token");

    // ✅ Fetch departments
    const fetchDepartments = async () => {
        try {
            const res = await axios.get(
                "http://localhost:5000/departments-with-designations",
                {
                    headers: { Authorization: `Bearer ${token}` },
                }
            );

            setDepartments(res.data);
        } catch (err) {
            console.error("Error fetching departments", err);
        }
    };

    useEffect(() => {
        fetchDepartments();
    }, []);

    // ✅ Create department
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await axios.post(
                "http://localhost:5000/create-department",
                { name, description },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            alert("Department created successfully");

            setName("");
            setDescription("");

            // 🔥 Refresh list immediately
            fetchDepartments();

        } catch (err) {
            alert(err.response?.data?.message || "Error creating department");
        }
    };

    return (
        <div className="card p-3 shadow-sm">
            <h5>Create Department</h5>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Department Name"
                    className="form-control mb-2"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <textarea
                    placeholder="Description"
                    className="form-control mb-2"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <button type="submit" className="btn btn-primary btn-sm">
                    Create
                </button>
            </form>

            {/* ✅ Pass departments as props */}
            <DepartmentList departments={departments} fetchDepartments={fetchDepartments} />
            {/* <DesignationManager departments={departments} /> */}
            <DesignationManager
    departments={departments}
    setDepartments={setDepartments}
/>

        </div>
    );
}

export default Department;
