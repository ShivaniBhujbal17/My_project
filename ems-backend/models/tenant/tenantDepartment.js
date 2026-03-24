const mongoose = require("mongoose");

function getTenantDepartmentModel(tenantDb) {
  if (tenantDb.models.Department) {
    return tenantDb.models.Department;
  }

  const departmentSchema = new mongoose.Schema(
    {
      name: { type: String, required: true },
      description: { type: String },
      orgId: { type: mongoose.Schema.Types.ObjectId, required: true },
      createdBy: { type: mongoose.Schema.Types.ObjectId, required: true },
    },
    { timestamps: true }
  );

  return tenantDb.model("Department", departmentSchema);
}

module.exports = { getTenantDepartmentModel };
