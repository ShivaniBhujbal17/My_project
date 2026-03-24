const mongoose = require("mongoose");

const AttendanceSchema = new mongoose.Schema({

  orgId: {
    type: mongoose.Schema.Types.ObjectId
  },

  employeeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  date: {
    type: Date,
    default: Date.now
  },

  type: {
    type: String,
    enum: ["WFO", "WFH"],
    default: "WFO"
  },

  checkInTime: Date,

  checkInLocation: {
    lat: Number,
    lng: Number
  },

  checkOutTime: Date,

  checkOutLocation: {
    lat: Number,
    lng: Number
  }

}, { timestamps: true });

module.exports = (connection)=>{
  return connection.models.Attendance ||
         connection.model("Attendance", AttendanceSchema);
};