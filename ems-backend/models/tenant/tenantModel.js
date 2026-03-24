// const mongoose = require("mongoose");

// function getTenantUserModel(tenantDb) {
//   // If model already exists in this connection, return it
//   if (tenantDb.models.User) {
//     return tenantDb.models.User;
//   }

//   // Otherwise, define schema and model
//   const userSchema = new mongoose.Schema({
//     employeeId: { type: String, required: true, unique: true },
//     orgId: { type: mongoose.Schema.Types.ObjectId, required: true },
//     name: { type: String, required: true },
//     email: { type: String, required: true, unique: true },
//     password: { type: String, required: true },
//     role: { type: String, enum: ["employee"], default: "employee" },
//   }, { timestamps: true });

//   return tenantDb.model("User", userSchema);
// }

// module.exports = { getTenantUserModel };




const mongoose = require("mongoose");

function getTenantUserModel(tenantDb) {
  // If model already exists in this connection, return it
  if (tenantDb.models.User) {
    return tenantDb.models.User;
  }

  // Sub-schemas
  const AddressSchema = new mongoose.Schema({
    street: { type: String, default: "" },
    city: { type: String, default: "" },
    state: { type: String, default: "" },
    country: { type: String, default: "" },
    pincode: { type: String, default: "" },
  });

  const EmergencyContactSchema = new mongoose.Schema({
    relativeName: { type: String, default: "" },
    contactNumber: { type: String, default: "" },
    relation: { type: String, default: "" },
  });

  const BankDetailsSchema = new mongoose.Schema({
    bankName: { type: String, default: "" },
    accountNumber: { type: String, default: "" },
    ifscCode: { type: String, default: "" },
    pfNumber: { type: String, default: "" },
    uanNumber: { type: String, default: "" },
  });

  // Main schema
  const userSchema = new mongoose.Schema({
    employeeId: { type: String, required: true, unique: true },
    orgId: { type: mongoose.Schema.Types.ObjectId, required: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    // password: { type: String, required: true },
    password: { type: String },
    setPasswordToken: { type: String },
    setPasswordExpires: { type: Date },

    role: { type: String, enum: ["employee", "admin"], default: "employee" },
    contact: { type: String, default: "" },
    gender: { type: String, default: "" },
    dob: { type: Date },
    maritalStatus: { type: String, default: "" },
    dateOfJoining: { type: Date },
    // department: { type: String, default: "" },
    // designation: { type: String, default: "" },
    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      required: true,
    },

    designation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Designation",
      required: true,
    },

    salary: { type: String, default: "" },
    salaryType: { type: String, default: "Monthly" },
    permanentAddress: { type: AddressSchema, default: {} },
    currentAddress: { type: AddressSchema, default: {} },
    emergencyContacts: { type: [EmergencyContactSchema], default: [] },
    bankDetails: { type: BankDetailsSchema, default: {} },
    panNumber: { type: String, default: "" },
    aadharNumber: { type: String, default: "" },
    image: { type: String, default: null },
    panCardPdf: { type: String, default: null },
    aadharCardPdf: { type: String, default: null },
    isDeleted: { type: Boolean, default: false },
  }, { timestamps: true });

  return tenantDb.model("User", userSchema);
}

module.exports = { getTenantUserModel };
