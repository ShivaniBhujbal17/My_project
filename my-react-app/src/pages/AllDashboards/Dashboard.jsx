import React, { useEffect } from "react";
import { useNavigate, Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";

function Dashboard() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/login");
    }
  }, [token, navigate]);

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="main-content-wrapper">
        <Header />

        <div className="main-container" style={{marginLeft:"100px"}}>
          {/* 🔥 Nested routes render here */}
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
