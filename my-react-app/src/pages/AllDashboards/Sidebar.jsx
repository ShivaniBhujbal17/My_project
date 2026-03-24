import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import axios from "axios";
import {
  HouseDoorFill,
  PersonPlusFill,
  BuildingFill,
  GearFill,
  BarChartFill,
  PersonLinesFill,
  BoxArrowRight
} from "react-bootstrap-icons";
import "./Sidebar.css";

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);
 const [orgLogo, setOrgLogo] = useState(null); // add this --------------------shivani
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchUser();
    
  }, []);

  const fetchUser = async () => {
  try {

    const res = await axios.get("http://localhost:5000/me", {
      headers: { Authorization: `Bearer ${token}` },
    });

    setUser(res.data);
  
      if (res.data.orgId) {
      fetchOrganization(res.data.orgId);
    }


  } catch (err) {
    console.error("Failed to fetch user");
  }
};

 
   const fetchOrganization = async (orgId) => {
  try {

    console.log("OrgId:", orgId);

    const res = await axios.get(
      `http://localhost:5000/organization/${orgId}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    console.log("Org API Response:", res.data);

    setOrgLogo(res.data.logo);

  } catch (err) {
    console.error("Failed to fetch organization", err);
  }
};

 

  const handleLinkClick = () => {
    if (window.innerWidth <= 768) {
      setIsOpen(false);
    }
  };

  if (!user) return null;

  // 🔥 Base dynamic path
  const basePath = `/${user.role}/${encodeURIComponent(
    user.name
  )}/${user._id}`;

  return (
    <>
      {/* Mobile Toggle */}
      <button
        className="sidebar-toggle d-md-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        ☰
      </button>

      <div className={`sidebar text-white ${isOpen ? "open" : ""}`}>
          {/* 🔥 Organization Logo ------------------------add this shivani*/}
              {orgLogo && (
          <div style={{ textAlign: "center", marginTop: "10px" }}>
            <img
              src={`http://localhost:5000/uploads/${orgLogo}?t=${Date.now()}`}
              alt="Organization Logo"
              style={{
                height: "50px",
                width: "auto",
                marginBottom: "10px"
              }}
            />
          </div>
        )}
        
        
        <ul className="nav flex-column text-center mt-4">

          {/* Dashboard */}
          <li className="nav-item">
            <NavLink
              to={`/dashboard/${user.role}/${encodeURIComponent(user.name)}/${user._id}`}
              className="nav-link"
              onClick={handleLinkClick}
            >
              <HouseDoorFill size={20} />
              <h6 className="mt-1">Dashboard</h6>
            </NavLink>
          </li>

          {/* 🔐 Admin Only Section */}
          {user.role === "admin" && (
            <>
              {/* Add Department */}
              <li className="nav-item">
                <NavLink
                  to={`/dashboard/${user.role}/${encodeURIComponent(user.name)}/${user._id}/add-department`}
                  className="nav-link"
                  onClick={handleLinkClick}
                >
                  <BuildingFill size={20} />
                  <h6 className="mt-1">Add Department</h6>
                </NavLink>
              </li>

              {/* Add Employee */}
              <li className="nav-item">
                <NavLink
                  to={`/dashboard/${user.role}/${encodeURIComponent(user.name)}/${user._id}/add-employee`}
                  className="nav-link"
                  onClick={handleLinkClick}
                >
                   <PersonLinesFill size={20} />
                  <h6>Add Employee</h6>
                </NavLink>

              </li>
            </>
          )}

          {/* Reports */}
        <li className="nav-item">
          <NavLink
            to={`/dashboard/${user.role}/${encodeURIComponent(user.name)}/${user._id}/reports`}
            className="nav-link"
            onClick={handleLinkClick}
          >
            <BarChartFill size={20} />
            <h6 className="mt-1">Reports</h6>
          </NavLink>
        </li>

          {/* Common Settings */}
         <li className="nav-item">
    <NavLink
      to={`/dashboard/${user.role}/${encodeURIComponent(user.name)}/${user._id}/settings`}
      className="nav-link"
      onClick={handleLinkClick}
    >
      <GearFill size={20} />
      <h6 className="mt-1">Settings</h6>
    </NavLink>
  </li>

        </ul>
      </div>
    </>
  );
}

export default Sidebar;
