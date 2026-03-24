module.exports = (conn) => {
  return conn.model("User", {
    name: String,
    email: String,
    roleId: String,
    departmentId: String
  });
};
