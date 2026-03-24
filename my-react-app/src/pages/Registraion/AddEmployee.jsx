// import { useState, useEffect } from "react";
// import axios from "axios";
// import "./AddEmployee.css";

// function AddEmployee() {
//   const initialForm = {
//     name: "",
//     email: "",
//     password: ""
//   };

//   const [showModal, setShowModal] = useState(false);
//   const [form, setForm] = useState(initialForm);

//   useEffect(() => {
//     if (showModal) {
//       document.body.classList.add("modal-open");
//     } else {
//       document.body.classList.remove("modal-open");
//     }
//   }, [showModal]);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const closeModal = () => {
//     setShowModal(false);
//     setForm(initialForm);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const token = localStorage.getItem("token");

//       await axios.post(
//         "http://localhost:5000/add-employee",
//         form,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`
//           }
//         }
//       );

//       alert("Employee created successfully");
//       closeModal();

//     } catch (error) {
//       alert(error.response?.data?.message || "Error creating employee");
//     }
//   };

//   return (
//     <>
//       <button  className="custom-outline-btn" onClick={() => setShowModal(true)}>
//         + Add Employee
//       </button>

//       {showModal && (
//         <div className="custom-modal-overlay" onClick={closeModal}>
//           <div
//             className="modal-container"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="modal-header">
//               <h2>Add Employee</h2>
//               <button className="close-btn" onClick={closeModal}>
//                 ×
//               </button>
//             </div>

//             <form onSubmit={handleSubmit} className="modal-body">
//               <input
//                 name="name"
//                 placeholder="Employee Name"
//                 value={form.name}
//                 onChange={handleChange}
//                 required
//               />

//               <input
//                 name="email"
//                 type="email"
//                 placeholder="Employee Email"
//                 value={form.email}
//                 onChange={handleChange}
//                 required
//               />

//               <input
//                 type="password"
//                 name="password"
//                 placeholder="Password"
//                 value={form.password}
//                 onChange={handleChange}
//                 required
//               />

//               <div className="modal-footer">
//                 <button type="submit">Create Employee</button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// export default AddEmployee;


import { useState, useEffect } from "react";
import axios from "axios";
import "./AddEmployee.css";

function AddEmployee() {
  const [step, setStep] = useState(1);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    contact: "",
    employeeId: "",
    gender: "",
    dob: "",
    maritalStatus: "",
    dateOfJoining: "",
    department: "",
    designation: "",
    role: "employee",
    salary: "",
    salaryType: "Monthly",

    permanentAddress: { street: "", city: "", state: "", country: "", pincode: "" },
    currentAddress: { street: "", city: "", state: "", country: "", pincode: "" },
    emergencyContacts: [{ relativeName: "", contactNumber: "", relation: "" }],
    bankDetails: { bankName: "", accountNumber: "", ifscCode: "", pfNumber: "", uanNumber: "" },

    panNumber: "",
    aadharNumber: "",
  });

  const [files, setFiles] = useState({});
  const [departments, setDepartments] = useState([]);

  const token = localStorage.getItem("token");

  // ✅ Fetch Departments With Designations
  useEffect(() => {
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

    fetchDepartments();
  }, [token]);

  // ✅ Handle Input Change
  const handleChange = (e, parent = null, index = null) => {
    const { name, value } = e.target;

    if (parent && index !== null) {
      const updatedArray = [...form[parent]];
      updatedArray[index][name] = value;
      setForm({ ...form, [parent]: updatedArray });
    } else if (parent) {
      setForm({ ...form, [parent]: { ...form[parent], [name]: value } });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  // ✅ Handle Department Change (Reset Designation)
  const handleDepartmentChange = (e) => {
    const deptId = e.target.value;
    setForm({
      ...form,
      department: deptId,
      designation: "", // reset designation
    });
  };

  const handleFileChange = (e) => {
    setFiles({ ...files, [e.target.name]: e.target.files[0] });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  // ✅ Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();

    Object.keys(form).forEach((key) => {
      if (typeof form[key] === "object") {
        formData.append(key, JSON.stringify(form[key]));
      } else {
        formData.append(key, form[key]);
      }
    });

    Object.keys(files).forEach((key) => {
      formData.append(key, files[key]);
    });

    try {
      await axios.post("http://localhost:5000/add-employee", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Employee Created Successfully");
      setStep(1);
      window.location.reload();
    } catch (error) {
      alert(error.response?.data?.message || "Error");
    }
  };

  // ✅ Get Selected Department Object
  const selectedDepartment = departments.find(
    (dept) => dept._id === form.department
  )

  return (
    <>
      <button className="custom-outline-btn" data-bs-toggle="modal" data-bs-target="#employeeModal">
        + Add Employee
      </button>

      <div className="modal fade" id="employeeModal" tabIndex="-1">
        <div className="modal-dialog modal-xl modal-dialog-scrollable">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Add Employee (Step {step} of 4)</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                {/* STEP 1: Basic Info */}
                {step === 1 && (
                  <div className="row g-3">
                    <div className="col-md-6"><input className="form-control" name="name" placeholder="Name" onChange={handleChange} required /></div>
                    <div className="col-md-6"><input className="form-control" name="email" placeholder="Email" onChange={handleChange} required /></div>
                    {/* <div className="col-md-6"><input type="password" className="form-control" name="password" placeholder="Password" onChange={handleChange} required /></div> */}
                    <div className="col-md-6"><input className="form-control" name="contact" placeholder="Contact" onChange={handleChange} /></div>
                    <div className="col-md-6"><input className="form-control" name="employeeId" placeholder="Employee ID" onChange={handleChange} /></div>
                    <div className="col-md-6">
                      <select className="form-select" name="gender" onChange={handleChange}>
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div className="col-md-6"><input type="date" className="form-control" name="dob" placeholder="DOB" onChange={handleChange} /></div>

                    <div className="col-md-6">
                      <select
                        className="form-select"
                        name="maritalStatus"
                        value={form.maritalStatus}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select Marital Status</option>
                        <option value="Single">Single</option>
                        <option value="Married">Married</option>
                        <option value="Divorced">Divorced</option>
                        <option value="Widowed">Widowed</option>
                      </select>
                    </div>
                    <div className="col-md-6"><input type="date" className="form-control" name="dateOfJoining" placeholder="Date of Joining" onChange={handleChange} /></div>


                    {/* ✅ Department Dropdown */}
                    <div className="col-md-6">
                      <select
                        className="form-select"
                        value={form.department}
                        onChange={handleDepartmentChange}
                        required
                      >
                        <option value="">Select Department</option>
                        {departments.map((dept) => (
                          <option key={dept._id} value={dept._id}>
                            {dept.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* ✅ Designation Dropdown */}
                    <div className="col-md-6">
                      <select
                        className="form-select"
                        name="designation"
                        value={form.designation}
                        onChange={handleChange}
                        disabled={!form.department}
                        required
                      >
                        <option value="">Select Designation</option>
                        {selectedDepartment?.designations?.map((des) => (
                          <option key={des._id} value={des._id}>
                            {des.name}
                          </option>
                        ))}
                      </select>
                    </div>


                  </div>
                )}

                {/* STEP 2: Addresses & Emergency Contacts */}
                {step === 2 && (
                  <div className="row g-3">
                    <h6>Permanent Address</h6>
                    {["street", "city", "state", "country", "pincode"].map((field) => (
                      <div className="col-md-6" key={field}>
                        <input
                          className="form-control"
                          name={field}
                          placeholder={`Permanent ${field}`}
                          onChange={(e) => handleChange(e, "permanentAddress")}
                        />
                      </div>
                    ))}

                    <h6>Current Address</h6>
                    {["street", "city", "state", "country", "pincode"].map((field) => (
                      <div className="col-md-6" key={field}>
                        <input
                          className="form-control"
                          name={field}
                          placeholder={`Current ${field}`}
                          onChange={(e) => handleChange(e, "currentAddress")}
                        />
                      </div>
                    ))}

                    <h6>Emergency Contact</h6>
                    {form.emergencyContacts.map((contact, index) => (
                      <div key={index} className="col-md-12 mb-2">
                        <input className="form-control mb-1" name="relativeName" placeholder="Relative Name" onChange={(e) => handleChange(e, "emergencyContacts", index)} />
                        <input className="form-control mb-1" name="contactNumber" placeholder="Contact Number" onChange={(e) => handleChange(e, "emergencyContacts", index)} />
                        <input className="form-control mb-1" name="relation" placeholder="Relation" onChange={(e) => handleChange(e, "emergencyContacts", index)} />
                      </div>
                    ))}
                  </div>
                )}

                {/* STEP 3: Bank & PF Details */}
                {step === 3 && (
                  <div className="row g-3">
                    {["bankName", "accountNumber", "ifscCode", "pfNumber", "uanNumber"].map((field) => (
                      <div className="col-md-6" key={field}>
                        <input className="form-control" name={field} placeholder={field} onChange={(e) => handleChange(e, "bankDetails")} />
                      </div>
                    ))}
                  </div>
                )}

                {/* STEP 4: PAN, Aadhar & Files */}
                {step === 4 && (
                  <div className="row g-3">
                    <div className="col-md-6"><input className="form-control" name="panNumber" placeholder="PAN Number" onChange={handleChange} /></div>
                    <div className="col-md-6"><input className="form-control" name="aadharNumber" placeholder="Aadhar Number" onChange={handleChange} /></div>
                    <div className="col-md-6"><input type="file" className="form-control" name="panCardPdf" onChange={handleFileChange} /></div>
                    <div className="col-md-6"><input type="file" className="form-control" name="aadharCardPdf" onChange={handleFileChange} /></div>
                    <div className="col-md-6"><input type="file" className="form-control" name="image" onChange={handleFileChange} /></div>
                  </div>
                )}
              </div>

              {/* Footer Buttons */}
              <div className="modal-footer justify-content-end">
                {step > 1 && <button type="button" className="btn btn-outline-secondary btn-sm me-2" onClick={prevStep}>Previous</button>}
                {step < 4 && <button type="button" className="btn btn-outline-primary btn-sm" onClick={nextStep}>Next</button>}
                {step === 4 && <button type="submit" className="btn btn-success btn-sm">Create Employee</button>}
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default AddEmployee;
