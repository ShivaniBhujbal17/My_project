import React from "react";
import AddLogo from "./AddLogo";

function AdminSetting() {
  return (
    <div className="container mt-4">
      <h3>Admin Settings</h3>

      {/* ✅ Just call component */}
      <AddLogo />
    </div>
  );
}

export default AdminSetting;