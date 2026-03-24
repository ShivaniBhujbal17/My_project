// models/Designation.js
const mongoose = require("mongoose");

function getTenantDesignationModel(tenantDb) {
  if (tenantDb.models.Designation) {
    return tenantDb.models.Designation;
  }

  const designationSchema = new mongoose.Schema(
    {
      name: { type: String, required: true },

      departmentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Department",
        required: true,
      },

      orgId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
      },
    },
    { timestamps: true }
  );

  return tenantDb.model("Designation", designationSchema);
}

module.exports = { getTenantDesignationModel };
