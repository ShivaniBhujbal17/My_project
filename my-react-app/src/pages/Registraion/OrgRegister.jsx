import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import "./Login.css"; // ✅ reuse same css

function OrgRegister() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    orgName: "",
    orgCode: "",
    adminName: "",
    email: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (
      !form.orgName ||
      !form.orgCode ||
      !form.adminName ||
      !form.email ||
      !form.password
    ) {
      setErrorMessage("All fields are required");
      return false;
    }

    if (form.password.length < 8) {
      setErrorMessage("Password must be at least 8 characters long");
      return false;
    }

    setErrorMessage("");
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      await axios.post("http://localhost:5000/register-org", form);
      alert("Organization Registered Successfully");
      navigate("/login");
    } catch (err) {
      setErrorMessage(
        err.response?.data?.message || "Registration failed"
      );
    }
  };

  return (
    <div className="full-screen-container login-bg">
      <div className="login-container " >
         <div className="login-scroll">
        <div className="login-form-container ">
          <img
            src="/emscwslogo.png"
            style={{ width: "170px", height: "67px" }}
            alt="Logo"
          />

          <h1 className="login-subtitle">Register Organization</h1>

          <form onSubmit={handleSubmit}>
            {/* Organization Name */}
            <div className="input-group">
              <label>Organization Name</label>
              <input
                type="text"
                name="orgName"
                placeholder="Organization Name"
                value={form.orgName}
                onChange={handleChange}
              />
            </div>

            {/* Organization Code */}
            <div className="input-group">
              <label>Organization Code</label>
              <input
                type="text"
                name="orgCode"
                placeholder="Unique Code (e.g. ems01)"
                value={form.orgCode}
                onChange={handleChange}
              />
            </div>

            {/* Admin Name */}
            <div className="input-group">
              <label>Admin Name</label>
              <input
                type="text"
                name="adminName"
                placeholder="Admin Name"
                value={form.adminName}
                onChange={handleChange}
              />
            </div>

            {/* Email */}
            <div className="input-group">
              <label>E-mail Address</label>
              <input
                type="email"
                name="email"
                placeholder="Admin Email"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            {/* Password */}
            <div className="input-group">
              <label>Password</label>
              <div className="password-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create Password"
                  value={form.password}
                  onChange={handleChange}
                />
                <span
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} style={{ color: "#3A5FBE" }}/>
                </span>
              </div>
            </div>

            {errorMessage && (
              <p className="text-danger mb-0">{errorMessage}</p>
            )}

            <button type="submit" className="btn-login">
              Register
            </button>

            <div className="forgot-link1" style={{ marginTop: "15px" }}>
              <Link to="/login">Already have an account? Login</Link>
            </div>
          </form>
        </div>
        </div>
      </div>
    </div>
  );
}

export default OrgRegister;
