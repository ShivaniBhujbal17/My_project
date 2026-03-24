// import { useParams, Navigate } from "react-router-dom";
// import AdminDashboard from "./pages/AllDashboards/AdminDashboard";
// import EmployeeDashboard from "./pages/AllDashboards/EmployeeDashboard";
// function RoleBasedHome() {
//   const { role } = useParams();

//   if (role === "admin") {
//     return <AdminDashboard />;
//   }

//   if (role === "employee") {
//     return <EmployeeDashboard />;
//   }

//   return <Navigate to="/login" />;
// }

// export default RoleBasedHome;


import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import AdminDashboard from "./pages/AllDashboards/AdminDashboard";
import EmployeeDashboard from "./pages/AllDashboards/EmployeeDashboard";

function RoleBasedHome() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch("http://localhost:5000/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();
        setUser(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  if (loading) return <h2>Loading...</h2>;

  if (!user) return <Navigate to="/login" />;

  if (user.role === "admin") {
    return <AdminDashboard user={user}/>;
  }

  if (user.role === "employee") {
    return <EmployeeDashboard />;
  }

  return <Navigate to="/login" />;
}

export default RoleBasedHome;
