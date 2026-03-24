const mongoose = require("mongoose");

const holidaySchema = new mongoose.Schema(
{
  title: { type: String, required: true },
  date: { type: Date, required: true },
  type: {
    type: String,
    enum: ["public", "company", "optional"],
    default: "company"
  },
  description: String,

  orgId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
  },

  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
  }
},
{ timestamps: true }
);

const getTenantHolidayModel = (db) => {
  return db.models.Holiday || db.model("Holiday", holidaySchema);
};

module.exports = { getTenantHolidayModel };