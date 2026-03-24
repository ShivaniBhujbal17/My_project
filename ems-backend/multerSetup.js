const multer = require("multer");
const path = require("path");
const fs = require("fs");

// ✅ Ensure uploads folder exists
const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// 🔹 Configure storage to save files to disk
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir); // save files in "uploads" folder
  },
  filename: function (req, file, cb) {
    // Unique filename: timestamp-originalfilename
    cb(null, Date.now() + "-" + file.originalname);
  }
});

// 🔹 Initialize multer with storage
const upload = multer({ storage });

// 🔹 Export upload middleware to use in routes
module.exports = upload;
