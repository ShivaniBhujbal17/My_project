import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Header.css";

function Header() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  const [openDropdown, setOpenDropdown] = useState(false);


  // Fetch logged-in user data
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const url =
          role === "admin"
            ? "http://localhost:5000/admin/profile"
            : "http://localhost:5000/employee/profile";

        const res = await axios.get(url, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data);
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || "Failed to fetch user data");
      }
    };

    if (token) fetchUser();
  }, [token, role]);

  const handleLogout = async () => {
    try {
      await axios.post(
        "http://localhost:5000/logout",
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      localStorage.clear();
      navigate("/login");
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  if (error) return <p>{error}</p>;
  if (!user) return <p>Loading user info...</p>;

  return (
   <header className="header-wrapper">
  {/* Left Side */}
  <div className="user-info">
    <h2 className="user-greeting">
      Hello, {user.name}
    </h2>
    <p className="user-role">
      {user.role}
    </p>
  </div>

  {/* Right Side */}
  <div className="header-actions-group">

    {/*  Notification */}
   <button className="btn position-relative focus-ring">
          <i className="bi bi-bell fs-5 text-secondary"></i>
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
            3
          </span>
        </button> 

    {/*  Profile Dropdown */}
    <div className="profile-wrapper position-relative focus-ring">
        <button
          className="btn p-0 focus-ring"
          onClick={() => setOpenDropdown(!openDropdown)}
        >
          <img
            src={
              user?.image
                ? user.image.startsWith("http")
                  ? user.image
                  : `http://localhost:8000/uploads/${user.image}`
                : "/myprofile.jpg"
            }
            alt="Profile"
            className="profile-img rounded-circle border border-2 border-primary"
          />
        </button>

        {openDropdown && (
          <div className="profile-dropdown-menu shadow-lg">

            {/* HEADER */}
            <div className="px-3 py-3 border-bottom bg-light rounded-top">
              <div className="d-flex align-items-center mb-2">
                <img
                  src={
                    user?.image
                      ? user.image.startsWith("http")
                        ? user.image
                        : `http://localhost:8000/uploads/${user.image}`
                      : "/myprofile.jpg"
                  }
                  alt="Profile"
                  className="rounded-circle me-2"
                  width="40"
                  height="40"
                />

                <div>
                  <p className="mb-0 fw-semibold text-capitalize" style={{ fontSize: "14px" }}>
                    {user.name}
                  </p>

                  <span className="badge bg-primary text-uppercase" style={{ fontSize: "10px" }}>
                    {user.role}
                  </span>
                </div>
              </div>

              <small className="text-muted" style={{ fontSize: "12px" }}>
                {user.email || ""}
              </small>
            </div>

            {/* VIEW PROFILE */}
            <NavLink
              to={`/dashboard/${user.role}/${user.name}/${user._id}/myprofile`}
              className="dropdown-item"
              onClick={() => setOpenDropdown(false)}
            >
              <i className="bi bi-person"></i>
              <span>View Profile</span>
            </NavLink>

            {/* LOGOUT */}
            <button
              className="dropdown-item"
              onClick={handleLogout}
            >
              <i className="bi bi-box-arrow-right"></i>
              <span>Sign Out</span>
            </button>

          </div>
        )}
      </div>

    {/*  Employee ID */}
    {user.employeeId && (
      <span className="employee-id-text">
        {user.employeeId}
      </span>
    )}

    {/*  Company Logo */}
    <img
      src="/emscwslogo.png"
      alt="Company Logo"
      className="company-logo-img"
    />
  </div>
</header>
  );
}

export default Header;
