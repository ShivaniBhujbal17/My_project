const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
{
  title: { type: String, required: true },
  description: String,

  eventDate: { type: Date, required: true },

  startTime: String,
  endTime: String,

  location: String,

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

const getTenantEventModel = (db) => {
  return db.models.Event || db.model("Event", eventSchema);
};

module.exports = { getTenantEventModel };