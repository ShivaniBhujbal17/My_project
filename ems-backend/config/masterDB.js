const mongoose = require("mongoose");

const connectMasterDB = async () => {
  await mongoose.connect("mongodb://127.0.0.1:27017/ems_master");
  console.log("Master DB Connected");
};

module.exports = connectMasterDB;
