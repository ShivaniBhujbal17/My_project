const mongoose = require("mongoose");

const MasterUserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, default: "admin" },
  orgId: mongoose.Schema.Types.ObjectId,
  dbName: String
});

module.exports = mongoose.model("MasterUser", MasterUserSchema);
