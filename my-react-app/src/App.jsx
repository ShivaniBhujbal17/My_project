import { BrowserRouter, Routes, Route } from "react-router-dom";

import OrgRegister from "./pages/Registraion/OrgRegister";
import Login from "./pages/Registraion/Login";

import Dashboard from "./pages/AllDashboards/Dashboard";
import AddEmployee from "./pages/Registraion/AddEmployee";
import RoleBasedHome from "./RoleBasedHome";
import './App.css';
import EmployeeList from "./pages/OnlyForAdmin/EmployeeList";
import Department from "./pages/Department/Department";
import SetPassword from "./pages/Registraion/SetPassword";
import ForgotPassword from "./pages/Registraion/ForgotPassword";
import ResetPassword from "./pages/Registraion/ResetPassword";
import MyProfile from "./pages/Profiles/MyProfile";
import ViewEmployeeDetails from "./pages/OnlyForAdmin/ViewEmployeeDetails";
import RoleBasedSetting from "./RoleBasedSetting";
function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<OrgRegister />} />
        <Route path="/login" element={<Login />} />
        {/* <Route path="/set-password/:token" element={<SetPassword />} /> */}
        <Route path="/set-password/:token" element={<SetPassword />} />
        <Route path="/password/:token" element={<ResetPassword />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        {/* <Route path="/password/:token" element={<SetPassword />} /> */}

        {/* Dynamic Dashboard Layout */}
        <Route
          path="/dashboard/:role/:username/:id"
          element={<Dashboard />}
        >
          {/* Default dashboard based on role */}
          <Route index element={<RoleBasedHome />} />

          {/* Admin Route */}
          <Route path="add-employee" element={<EmployeeList />} />
          <Route path="add-department" element={<Department />} />
          <Route path="employee/:id" element={<ViewEmployeeDetails />} />
          {/* Add this */}
          <Route path="myprofile" element={<MyProfile />} />
        <Route path="settings" element={<RoleBasedSetting />} />

        </Route>
       

      </Routes>
       
    </BrowserRouter>
  );
}

export default App;
