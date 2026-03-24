const mongoose = require("mongoose");

const OrganizationSchema = new mongoose.Schema({
  name: String,
  orgCode: { type: String, unique: true },
  dbName: String,
  // Office Location & Address
 // add this
  logo: {
    type: String
  },

  officeLocation: {
    latitude: Number,
    longitude: Number,
    radius: {
      type: Number,
      default: 200 // meters
    },
    address: {
      street: String,
      layout: String,
      city: String,
      district: String,
      state: String,
      country: String,
      postalCode: String,
      fullAddress: String // optional combined field
    }
  },

  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Organization", OrganizationSchema);
