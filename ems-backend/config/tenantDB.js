const mongoose = require("mongoose");

const connections = {};

const getTenantDB = async (dbName) => {
  if (!connections[dbName]) {
    connections[dbName] = await mongoose.createConnection(
      `mongodb://127.0.0.1:27017/${dbName}`
    );
    console.log(`Tenant DB Connected: ${dbName}`);
  }
  return connections[dbName];
};

module.exports = getTenantDB;
