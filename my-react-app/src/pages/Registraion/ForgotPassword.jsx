// import { useState } from "react";
// import { useSearchParams } from "react-router-dom";
// import axios from "axios";

// function ForgotPassword() {
//   const [email, setEmail] = useState("");
//   const [searchParams] = useSearchParams();
//   const dbName = searchParams.get("db"); // MUST send db

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       await axios.post(
//         `http://localhost:5000/forgot-password?db=${dbName}`,
//         { email }
//       );

//       alert("Password reset link generated. Check backend console or email!");

//     } catch (err) {
//       alert(err.response?.data?.message || "Error");
//     }
//   };

//   return (
//     <div className="container mt-5">
//       <h2>Forgot Password</h2>
//       <form onSubmit={handleSubmit}>
//         <input
//           type="email"
//           className="form-control mb-3"
//           placeholder="Enter Email"
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />
//         <button type="submit" className="btn btn-warning">Send Reset Link</button>
//       </form>
//     </div>
//   );
// }

// export default ForgotPassword;

import { useState } from "react";
import axios from "axios";
import "./Login.css";
import { Link } from "react-router-dom";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  
  const [errors, setErrors] = useState({});

 const handleSubmit = async (e) => {
  e.preventDefault();

  const newErrors = {};
  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(com|in)$/;

  if (!email) {
    newErrors.email = "Email is required";
  } else if (!emailPattern.test(email)) {
    newErrors.email =
      "Enter a valid email (e.g., abc@gmail.com or abc@creativewebsolution.in)";
  }

  setErrors(newErrors);

  if (Object.keys(newErrors).length > 0) return;

  try {
    await axios.post("http://localhost:5000/forgot-password", { email });

    alert("Password reset link generated. Check backend console or email!");
    setEmail("");

  } catch (err) {
    setErrors({
      email: err.response?.data?.message || "Error generating reset link",
    });
  }
};

  return (
    <div className="full-screen-container forgot-bg">
  <div className="login-container"  style={{ padding: "40px 30px" }}>
    <div className="login-form-container">

      {/* Logo */}
      <img
        src="/emscwslogo.png"
        alt="Logo"
        style={{ width: "170px", height: "67px", marginBottom: "10px" }}
      />

      {/* Title */}
      <h1 className="login-subtitle" >
        Forgot Password?
      </h1>

      {/* Description */}
      <p
        style={{
          color: "#3a5fbf",
          fontSize: "14px",
          marginBottom: "25px",
          lineHeight: "1.5",
        }}
      >
        Enter your registered email address.<br />
        We will send you a link to reset your password.
      </p>

      <form onSubmit={handleSubmit}>

        {/* Email Input */}
        <div className="input-group" style={{ marginBottom: "20px" }}>
        <label>E-mail Address</label>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {errors.email && (
          <small className="text-danger">{errors.email}</small>
        )}
      </div>

        {/* Button */}
        <button
          type="submit"
          className="btn-login"
          style={{ marginTop: "5px" }}
        >
          Send Reset Link
        </button>

      </form>

      {/* Back to Login */}
      <div className="forgot-link1" style={{ marginTop: "10px" }}>
       <Link to="/login" style={{ fontWeight: "500" }}>
        Back to Login
      </Link>
      </div>

    </div>
  </div>
</div>
  );
}

export default ForgotPassword;