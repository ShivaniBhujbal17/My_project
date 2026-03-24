// import { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import "./Login.css";

// function Login() {
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");

//   // const handleLogin = async (e) => {
//   //   e.preventDefault();

//   //   if (!email || !password) {
//   //     setError("Email and Password are required");
//   //     return;
//   //   }

//   //   try {
//   //     const res = await axios.post("http://localhost:5000/login", {
//   //       email,
//   //       password,
//   //     });

//   //     localStorage.setItem("token", res.data.token);
//   //     localStorage.setItem("role", res.data.role);
//   //     localStorage.setItem("org", res.data.org);
//   //     localStorage.setItem("name", res.data.name);
//   //     localStorage.setItem("email", res.data.email);
//   //     localStorage.setItem("userId", res.data.userId);

//   //     // navigate("/dashboard");
//   //     navigate(`/dashboard/${res.data.role}/${res.data.name}/${res.data.userId}`);

//   //   } catch (err) {
//   //     setError("Invalid credentials");
//   //   }
//   // };

//   const handleLogin = async (e) => {
//   e.preventDefault();
//   try {
//     const res = await axios.post("http://localhost:5000/login", { email, password });

//     localStorage.setItem("token", res.data.token);
//     localStorage.setItem("role", res.data.role);
//     localStorage.setItem("org", res.data.orgId);
//     localStorage.setItem("name", res.data.name);
//     localStorage.setItem("email", res.data.email);
//     localStorage.setItem("userId", res.data.userId);

//     // Redirect based on role
//     if (res.data.role === "admin")
//       navigate(`/dashboard/${res.data.role}/${res.data.name}/${res.data.userId}`);
   

//   } catch (err) {
//     setError("Invalid credentials");
//   }
// };

//   return (
//     <div className="full-screen-container login-bg">
//       <div className="login-container">
//         <h2 className="title">EMS Login</h2>

//         <form onSubmit={handleLogin}>
//           <div className="input-group">
//             <label>Email</label>
//             <input
//               type="email"
//               placeholder="Enter email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//             />
//           </div>

//           <div className="input-group">
//             <label>Password</label>
//             <input
//               type="password"
//               placeholder="Enter password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//             />
//           </div>

//           {error && <p className="error-text">{error}</p>}

//           <button className="btn-primary">Login</button>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default Login;


import { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";


function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});
  const [errorMessage, setErrorMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // ✅ Load saved credentials
  useEffect(() => {
    const savedEmail = localStorage.getItem("rememberedEmail");
    const savedPassword = localStorage.getItem("rememberedPassword");
    const savedRemember = localStorage.getItem("rememberMe") === "true";

    if (savedRemember && savedEmail && savedPassword) {
      setEmail(savedEmail);
      setPassword(savedPassword);
      setRememberMe(true);
    }
  }, []);

  const validate = () => {
    const newErrors = {};

    if (!email) newErrors.email = "Email is required";
    else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(com|in)$/.test(email))
      newErrors.email = "Please enter a valid email";

    if (!password) newErrors.password = "Password is required";
    else if (password.length < 8)
      newErrors.password = "Password must be at least 8 characters long";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (e) => {
    e.preventDefault();

   if (!validate()) return;

    try {
      const res = await axios.post("http://localhost:5000/login", {
        email,
        password,
      });

      // Store user info
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("org", res.data.orgId);
      localStorage.setItem("name", res.data.name);
      localStorage.setItem("email", res.data.email);
      localStorage.setItem("userId", res.data.userId);

      // ✅ Remember Me logic
      if (rememberMe) {
        localStorage.setItem("rememberedEmail", email);
        localStorage.setItem("rememberedPassword", password);
        localStorage.setItem("rememberMe", "true");
      } else {
        localStorage.removeItem("rememberedEmail");
        localStorage.removeItem("rememberedPassword");
        localStorage.removeItem("rememberMe");
      }

      // Redirect
      if (res.data.role === "admin") {
        navigate(`/dashboard/admin/${res.data.name}/${res.data.userId}`);
      } else if (res.data.role === "employee") {
        navigate(`/dashboard/employee/${res.data.name}/${res.data.userId}`);
      } else {
        navigate("/");
      }
        } catch (err) {
      console.error(err);

      const message =
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Invalid credentials";

      setErrorMessage(
        typeof message === "object"
          ? message.password || message.email || "Invalid credentials"
          : message
      );
    }
  };

  return (
    <div className="full-screen-container login-bg">
      <div className="login-form-container">
        <div className="login-container" style={{ padding: "40px 30px" }}>

          <img
            src="/emscwslogo.png"
            style={{ width: "170px", height: "67px" }}
            alt="Logo"
          />

          <h1 className="title">EMS Login</h1>

          <form onSubmit={handleLogin}>
            <div className="input-group">
              <label>E-mail Address</label>
              <input
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              {errors.email && (
                <small className="text-danger">{errors.email}</small>
              )}
            </div>

            <div className="input-group">
            <label>Password</label>

            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <span
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                <FontAwesomeIcon
                  icon={showPassword ? faEyeSlash : faEye}
                  style={{ color: "#3A5FBE" }}
                />
              </span>
            </div>

            {errors.password && (
              <small className="text-danger">{errors.password}</small>
            )}

            {errorMessage && (
            <p className="text-danger">
              {typeof errorMessage === "object"
                ? errorMessage.password || errorMessage.email || "Login failed"
                : errorMessage}
            </p>
          )}
          </div>

          

            <div className="login-options">
              <div className="remember-me">
                <input
                  type="checkbox"
                  id="rememberMe"
                  checked={rememberMe}
                  onChange={() => setRememberMe(!rememberMe)}
                />
                <label htmlFor="rememberMe">Remember Me</label>
              </div>

              <div className="forgot-link1">
                <Link to="/forgot-password">Forgot Password?</Link>
              </div>
            </div>

            <button type="submit" className="btn-login">
              Sign In
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;