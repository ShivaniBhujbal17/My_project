import { useParams, useSearchParams , Link } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";


function SetPassword() {
  const { token } = useParams();
  const [searchParams] = useSearchParams();
  const dbName = searchParams.get("db");

  const [password, setPassword] = useState("");

const [showPassword, setShowPassword] = useState(false);


const [confirmPassword, setConfirmPassword] = useState("");

const [showConfirmPassword, setShowConfirmPassword] = useState(false);
const [message, setMessage] = useState("");
 const handleSubmit = async (e) => {
  e.preventDefault();

  await axios.post(
    `http://localhost:5000/set-password/${token}?db=${dbName}`,
    { password }
  );

  alert("Password Set Successfully");
  window.location.href = "/login";
};


  return (
  <div className="full-screen-container forgot-bg">
  <div className="login-container" style={{ padding: "40px 30px" }}>
    <div className="login-form-container">
      <img
        src="/emscwslogo.png"
        style={{ width: "170px", height: "67px" }}
        alt="Logo"
      />

      <h1 className="login-subtitle">Set Your Password</h1>

      {message && <p className="text-success">{message}</p>}

      <form onSubmit={handleSubmit}>
        
        {/* Password Field */}
        <div className="input-group" style={{ position: "relative" }}>
          <label>Enter New Password</label>
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <FontAwesomeIcon
            icon={showPassword ? faEyeSlash : faEye}
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: "absolute",
              right: "10px",
              top: "35px",
              cursor: "pointer",
              color: "#3A5FBE"
            }}
          />
        </div>

        {/* Confirm Password Field */}
        <div
          className="input-group"
          style={{ position: "relative", marginTop: "15px" }}
        >
          <label>Confirm Password</label>
          <input
            type={showConfirmPassword ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <FontAwesomeIcon
            icon={showConfirmPassword ? faEyeSlash : faEye}
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            style={{
              position: "absolute",
              right: "10px",
              top: "35px",
              cursor: "pointer",
              color: "#3A5FBE"
            }}
          />
        </div>


        <button type="submit"  className="btn-login">
          Set Password
        </button>
        
        <div className="forgot-link1" style={{ marginTop: "10px" }}>
          <Link to="/" style={{ fontWeight: "500" }}>Back To Login</Link>
        </div>
      </form>
    </div>
  </div>
</div>
  );
}

export default SetPassword;
