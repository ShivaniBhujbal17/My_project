import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import AdminSetting from "./pages/OnlyForAdmin/AdminSetting";


function RoleBasedSetting() {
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
    return <AdminSetting />;
  }

  

  return <Navigate to="/login" />;
}

export default RoleBasedSetting;