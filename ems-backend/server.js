const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const { authenticate, verifyAdmin } = require("./middleware/auth");
/* =========================
   IMPORT MASTER MODELS
========================= */
const Organization = require("./models/master/orgnization");
const MasterUser = require("./models/master/masterUser");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const crypto = require("crypto");
const nodemailer = require("nodemailer");

require("dotenv").config();



const app = express();
app.use(express.json());

// Serve the uploads folder statically
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
/* =========================
   CONFIG
========================= */
const MONGO_URI="mongodb+srv://komalcws_db_user:qgxPjEqvK3dzD0MW@cluster0.tzpydsf.mongodb.net"
const JWT_SECRET = "SECRET_KEY";
/* =========================
   CORS
========================= */
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

/* =========================
   MASTER DB CONNECTION
========================= */
mongoose
  .connect(`${MONGO_URI}/ems_master`)
  .then(() => console.log("Master DB Connected"))
  .catch(console.error);

/* =========================
   TENANT DB HANDLER
========================= */
const tenantConnections = {};

const getTenantDB = async (dbName) => {
  try {
    if (!tenantConnections[dbName]) {

      const connection = mongoose.createConnection(
        `${MONGO_URI}/${dbName}`
      );

      await new Promise((resolve, reject) => {
        connection.once("open", () => {
          console.log(`✅ Tenant DB Connected: ${dbName}`);
          resolve();
        });

        connection.on("error", (err) => {
          console.error(`❌ Tenant DB Error (${dbName}):`, err);
          reject(err);
        });
      });

      tenantConnections[dbName] = connection;
    }

    return tenantConnections[dbName];

  } catch (error) {
    console.error("Tenant DB Connection Error:", error);
    throw error;
  }
};
/* =========================
   MIDDLEWARE
========================= */
const authMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;

    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

const tenantMiddleware = async (req, res, next) => {
  try {
    let dbName;

    // ✅ Case 1: Logged in user
    if (req.user && req.user.dbName) {
      dbName = req.user.dbName;
    }

    // ✅ Case 2: Public route (set-password, login, etc.)
    else if (req.query.db) {
      dbName = req.query.db;
    }

    if (!dbName) {
      return res.status(400).json({
        message: "Tenant DB not specified"
      });
    }

    req.dbName = dbName;
    req.db = await getTenantDB(dbName);

    next();

  } catch (error) {
    console.error("Tenant Middleware Error:", error);
    res.status(500).json({ message: "Tenant database error" });
  }
};


/* =========================
   BASIC TEST API
========================= */
app.get("/", (req, res) => {
  res.send("EMS API is running...");
});


/* =========================
   REGISTER ORGANIZATION
========================= */
app.post("/register-org", async (req, res) => {
  try {
    const { orgName, orgCode, adminName, email, password } = req.body;
    const { street, layout, city, district, state, country, postalCode } = req.body;

    /* -------------------------
       1. VALIDATION
    ------------------------- */
    if (!orgName || !orgCode || !adminName || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const cleanOrgCode = orgCode.trim().toLowerCase();
    const cleanEmail = email.trim().toLowerCase();
    const dbName = `ems_${cleanOrgCode}`;

    /* -------------------------
       2. CHECK EXISTING ORG
    ------------------------- */
    const existingOrg = await Organization.findOne({ orgCode: cleanOrgCode });
    if (existingOrg) {
      return res.status(409).json({ message: "Organization already exists" });
    }

    /* -------------------------
       3. CHECK EXISTING ADMIN EMAIL
    ------------------------- */
    const existingUser = await MasterUser.findOne({ email: cleanEmail });
    if (existingUser) {
      return res.status(409).json({ message: "Admin email already exists" });
    }

    /* -------------------------
       4. CREATE ORGANIZATION
    ------------------------- */
    const newOrg = await Organization.create({
      name: orgName,
      orgCode: cleanOrgCode,
      dbName,
      officeLocation: {
    latitude: req.body.latitude,     // from form
    longitude: req.body.longitude,   // from form
    radius: req.body.radius || 200,
    address: {
      street,
      layout,
      city,
      district,
      state,
      country,
      postalCode,
      fullAddress: `${street}, ${layout}, ${city}, ${district}, ${state}, ${country}, ${postalCode}`
    }
  }
    });

    /* -------------------------
       5. HASH PASSWORD
    ------------------------- */
    const hashedPassword = await bcrypt.hash(password, 10);

    /* -------------------------
       6. CREATE MASTER ADMIN
    ------------------------- */
    await MasterUser.create({
      name: adminName,
      email: cleanEmail,
      password: hashedPassword,
      role: "admin",
      orgId: newOrg._id,   // 🔥 link org
      dbName
    });

    /* -------------------------
       7. CREATE TENANT DATABASE
    ------------------------- */
    await getTenantDB(dbName);

    /* -------------------------
       8. SUCCESS RESPONSE
    ------------------------- */
    res.status(201).json({
      message: "Organization Registered Successfully",
      organization: {
        id: newOrg._id,
        name: newOrg.name,
        orgCode: newOrg.orgCode
      }
    });

  } catch (error) {
    console.error("Register Org Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});
const allowRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Access denied" });
    }
    next();
  };
};
// get org data 
app.get(
  "/organization/:orgId",
  authenticate,
  allowRoles("admin", "employee"),
  async (req, res) => {
    try {

      // extra safety → admin can only access their own org
      if (req.user.orgId.toString() !== req.params.orgId) {
        return res.status(403).json({
          message: "Access denied for this organization"
        });
      }

      const org = await Organization.findById(req.params.orgId);

      if (!org) {
        return res.status(404).json({
          message: "Organization not found"
        });
      }

      res.json(org);

    } catch (err) {
      console.error(err);
      res.status(500).json({
        message: "Error fetching organization"
      });
    }
  }
);

/* =========================
   LOGIN (ADMIN/EMPLOYEE)
========================= */

app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const cleanEmail = email.trim().toLowerCase();

  console.log("Login attempt:", cleanEmail);

  // 1️⃣ Master DB
  let user = await MasterUser.findOne({ email: cleanEmail });

  if (user) {
    console.log("User found in MASTER DB");

    const match = await bcrypt.compare(password, user.password);
    console.log("Password match:", match);

    if (!match)
      return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      {
        _id: user._id,
        role: user.role,
        orgId: user.orgId,
        dbName: user.dbName
      },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.json({
      token,
      name: user.name,
      email: user.email,
      role: user.role,
      orgId: user.orgId,
      userId: user._id
    });
  }

  console.log("Not found in MASTER. Checking tenants...");

  const orgs = await Organization.find();

  for (let org of orgs) {
    console.log("Checking DB:", org.dbName);

    const tenantDB = await getTenantDB(org.dbName);
    const User = getTenantUserModel(tenantDB);

    user = await User.findOne({ email: cleanEmail });

    if (user) {
      console.log("User found in TENANT:", org.dbName);

      const match = await bcrypt.compare(password, user.password);
      console.log("Password match:", match);

      if (!match)
        return res.status(401).json({ message: "Invalid credentials" });

      const token = jwt.sign(
        {
          _id: user._id,
          role: user.role,
          orgId: user.orgId,
          dbName: org.dbName
        },
        JWT_SECRET,
        { expiresIn: "1d" }
      );

      return res.json({
        token,
        name: user.name,
        email: user.email,
        role: user.role,
        orgId: user.orgId,
        userId: user._id
      });
    }
  }

  console.log("User not found anywhere");
  return res.status(401).json({ message: "Invalid credentials" });
});

app.get("/admin/profile", authMiddleware, async (req, res) => {
  try {
    const admin = await MasterUser.findById(req.user._id).select("-password");

    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    res.json(admin);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});


// GET employee profile
app.get("/employee/profile", authMiddleware, tenantMiddleware, async (req, res) => {
  try {
    const User = getTenantUserModel(req.db);
    getTenantDepartmentModel(req.db);
getTenantDesignationModel(req.db);

    // fetch the logged-in employee using the ID from JWT
    const employee = await User.findById(req.user._id)
    .populate("department", "name")
  .populate("designation", "name")
  .select("-password");

    if (!employee) return res.status(404).json({ message: "Employee not found" });

    res.json(employee);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// for access sidebar
{/*
app.get("/me", authMiddleware, async (req, res) => {
  try {
    const { _id, role, dbName } = req.user;

    if (role === "admin") {
      const admin = await MasterUser.findById(_id).select("-password");
      return res.json(admin);
    }

    if (role === "employee") {
      const tenantDB = await getTenantDB(dbName);
      const User = getTenantUserModel(tenantDB);

      const employee = await User.findById(_id).select("-password");
       
      
      return res.json(employee);
    }

    res.status(403).json({ message: "Invalid role" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});
 */}
app.get("/me", authMiddleware, async (req, res) => {
  try {

    const { _id, role, dbName } = req.user;

    // 🔹 ADMIN
    if (role === "admin") {

      const admin = await MasterUser.findById(_id).select("-password");

      const org = await Organization.findById(admin.orgId);

      return res.json({
        ...admin.toObject(),
        orgLogo: org?.logo || null
      });
    }

    // 🔹 EMPLOYEE
    if (role === "employee") {

      const tenantDB = await getTenantDB(dbName);
      const User = getTenantUserModel(tenantDB);

      const employee = await User.findById(_id).select("-password");

      const org = await Organization.findById(employee.orgId);

      return res.json({
        ...employee.toObject(),
        orgLogo: org?.logo || null
      });
    }

    res.status(403).json({ message: "Invalid role" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});


/* =============================
   ADD EMPLOYEE (ADMIN ONLY)
============================= */
const { getTenantUserModel } = require("./models/tenant/tenantModel");
const User = require("./models/User");



// Storage config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // make sure folder exists
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

// File filter
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {

    // ✅ Allow logo image
    if (file.fieldname === "logo") {
       const ext = path.extname(file.originalname).toLowerCase();
      if (ext === ".jpg" || ext === ".jpeg" || ext === ".png") {
        return cb(null, true);
      } else {
        return cb(new Error("Logo must be JPG, JPEG or PNG"));
      }
    }

    // Image: accept only jpg, jpeg, png
    if (file.fieldname === "image") {
      const ext = path.extname(file.originalname).toLowerCase();
      if (ext === ".jpg" || ext === ".jpeg" || ext === ".png") {
        return cb(null, true);
      } else {
        return cb(new Error("Only PNG, JPG, JPEG files are allowed for image"));
      }
    }

    // PAN/Aadhar: accept only PDFs
    if (file.fieldname === "panCardPdf" || file.fieldname === "aadharCardPdf") {
      const ext = path.extname(file.originalname).toLowerCase();
      if (ext === ".pdf") {
        return cb(null, true);
      } else {
        return cb(new Error("Only PDF files are allowed for PAN/Aadhar"));
      }
    }

    cb(null, false); // reject all other files
  },
});



app.post(
  "/add-employee",
  authenticate,
  verifyAdmin,
  tenantMiddleware,
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "panCardPdf", maxCount: 1 },
    { name: "aadharCardPdf", maxCount: 1 }
  ]),
  async (req, res) => {
    try {
      /* =========================================
         1️⃣ Ensure Tenant DB Is Selected
      ========================================= */
      if (!req.db) {
        return res.status(400).json({
          message: "Tenant database not selected"
        });
      }

      console.log("Connected DB:", req.db.name); // 🔥 Debug

      /* =========================================
         2️⃣ Parse JSON Fields
      ========================================= */
      const permanentAddress = req.body.permanentAddress
        ? JSON.parse(req.body.permanentAddress)
        : {};

      const currentAddress = req.body.currentAddress
        ? JSON.parse(req.body.currentAddress)
        : {};

      const emergencyContacts = req.body.emergencyContacts
        ? JSON.parse(req.body.emergencyContacts)
        : [];

      const bankDetails = req.body.bankDetails
        ? JSON.parse(req.body.bankDetails)
        : {};

      /* =========================================
         3️⃣ Extract Required Fields
      ========================================= */
      const {
        name,
        email,
        role,
        contact,
        gender,
        dob,
        maritalStatus,
        dateOfJoining,
        department,
        designation,
        salary,
        salaryType,
        panNumber,
        aadharNumber
      } = req.body;

      if (!name || !email || !department || !designation) {
        return res.status(400).json({
          message: "Name, Email, Department & Designation are required"
        });
      }

      const cleanEmail = email.trim().toLowerCase();

      /* =========================================
         4️⃣ Get Tenant User Model
      ========================================= */
      const User = getTenantUserModel(req.db);

      /* =========================================
         5️⃣ Prevent Duplicate Email In Same Org
      ========================================= */
      const existingUser = await User.findOne({
        email: cleanEmail,
        orgId: req.user.orgId
      });

      if (existingUser) {
        return res.status(400).json({
          message: "Email already exists in this organization"
        });
      }

      /* =========================================
         6️⃣ Generate Employee ID
      ========================================= */
      const employeeId = "EMP" + Date.now();

      /* =========================================
         7️⃣ Generate Set Password Token
      ========================================= */
      const setToken = crypto.randomBytes(32).toString("hex");

      /* =========================================
         8️⃣ Create Employee (STORED IN TENANT DB)
      ========================================= */
      const newEmployee = await User.create({
        orgId: req.user.orgId,
        employeeId,
        name,
        email: cleanEmail,
        role: role || "employee",
        contact,
        gender,
        dob,
        maritalStatus,
        dateOfJoining,
        department,
        designation,
        salary,
        salaryType,
        permanentAddress,
        currentAddress,
        emergencyContacts,
        bankDetails,
        panNumber,
        aadharNumber,

        image: req.files?.image
          ? req.files.image[0].filename
          : null,

        panCardPdf: req.files?.panCardPdf
          ? req.files.panCardPdf[0].filename
          : null,

        aadharCardPdf: req.files?.aadharCardPdf
          ? req.files.aadharCardPdf[0].filename
          : null,

        setPasswordToken: setToken,
        // setPasswordExpires: Date.now() + 3600000 // 1 hour
        setPasswordExpires: Date.now() + 10 * 60 * 1000 // ✅ 10 minutes
      });

      /* =========================================
         9️⃣ Send Set Password Email
      ========================================= */
      const transporter = nodemailer.createTransport({
        host: "smtpout.secureserver.net",
        port: 465,
        secure: true,
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS
        }
      });

      const setPasswordLink = `http://localhost:5173/set-password/${setToken}?db=${req.dbName}`;

      await transporter.sendMail({
        from: `"EMS HR" <${process.env.EMAIL_USER}>`,
        to: cleanEmail,
        subject: "Set Your EMS Password",
        html: `
          <h3>Welcome to EMS</h3>
          <p>Your Employee ID: <b>${employeeId}</b></p>
          <p>Click the link below to set your password:</p>
          <a href="${setPasswordLink}">${setPasswordLink}</a>
          <p>This link expires in 1 hour.</p>
        `
      });

      /* =========================================
         🔟 Success Response
      ========================================= */
      res.status(201).json({
        message: "Employee added successfully & email sent",
        employee: newEmployee
      });

    } catch (err) {
      console.error("Add Employee Error:", err);
      res.status(500).json({
        message: "Server error"
      });
    }
  }
);



app.post("/set-password/:token", tenantMiddleware, async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    console.log("---- SET PASSWORD DEBUG ----");
    console.log("Token:", token);
    console.log("DB Name:", req.dbName);
    console.log("Password received:", password);

    // ✅ 1. Validate DB (Multi-tenant safety)
    if (!req.db) {
      return res.status(400).json({
        message: "Database not selected. Missing db query parameter."
      });
    }

    // ✅ 2. Validate password
    if (!password || password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters long"
      });
    }

    const User = getTenantUserModel(req.db);

    // ✅ 3. Find user by token & expiry
    const user = await User.findOne({
      setPasswordToken: token,
      setPasswordExpires: { $gt: Date.now() }
    });

    if (!user) {
      return res.status(400).json({
        message: "Invalid or expired token"
      });
    }

    // ✅ 4. Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // ✅ 5. Update user
    user.password = hashedPassword;
    user.setPasswordToken = null;
    user.setPasswordExpires = null;

    await user.save();

    console.log("Password successfully set for:", user.email);

    res.status(200).json({
      message: "Password set successfully"
    });

  } catch (err) {
    console.error("Set Password Error:", err);
    res.status(500).json({
      message: "Internal server error"
    });
  }
});


/* =========================================
   9️⃣ FORGOT PASSWORD
========================================= */

/* =========================================
   🔟 RESET PASSWORD
========================================= */

app.post("/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: "Email required" });

    const orgs = await Organization.find();

    for (let org of orgs) {
      const tenantDB = await getTenantDB(org.dbName);
      const User = getTenantUserModel(tenantDB);

      const user = await User.findOne({ email });
      if (!user) continue;

      // 🔹 create JWT token containing user ID + dbName, expires in 1 hour
      const token = jwt.sign(
        { userId: user._id, dbName: org.dbName },
        JWT_SECRET,
        { expiresIn: "1h" }
      );

      const resetLink = `http://localhost:5173/password/${token}`;
      console.log("RESET LINK:", resetLink);

      // send email here (optional)
      // return res.json({ message: "Reset link generated", link: resetLink });
    // 🔹 send email
      const transporter = nodemailer.createTransport({
        host: "smtpout.secureserver.net", // example: GoDaddy SMTP
        port: 465,
        secure: true,
        auth: {
          user: process.env.EMAIL_USER, // your email
          pass: process.env.EMAIL_PASS, // your email password
        },
      });

      const mailOptions = {
        from: `"EMS HR" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: "EMS Password Reset",
        html: `
          <h3>Hello ${user.name}</h3>
          <p>You requested a password reset for EMS.</p>
          <p>Click the link below to set your password (expires in 1 hour):</p>
          <a href="${resetLink}">${resetLink}</a>
          <p>If you didn't request this, please ignore this email.</p>
        `,
      };

      await transporter.sendMail(mailOptions);

      return res.json({
        message: "Reset link sent to employee email!",
      });
  
    }

    return res.status(404).json({ message: "Email not found" });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});
app.post("/password/:token", async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    if (!password || password.length < 6)
      return res.status(400).json({ message: "Password must be at least 6 characters" });

    // ✅ Decode JWT
    let payload;
    try {
      payload = jwt.verify(token, JWT_SECRET);
    } catch (err) {
      return res.status(400).json({ message: "Invalid or expired token" });
    }

    const { userId, dbName } = payload;

    const tenantDB = await getTenantDB(dbName);
    const User = getTenantUserModel(tenantDB);

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const hashedPassword = await bcrypt.hash(password, 10);
    user.password = hashedPassword;
    await user.save();

    return res.json({ message: "Password updated successfully" });

  } catch (err) {
    console.error("Reset Password Error:", err);
    return res.status(500).json({ message: "Server error" });
  }
});
/* =============================
   GET EMPLOYEES OF ADMIN ORG
============================= */
app.get(
  "/employees",
  authenticate,
  verifyAdmin,
  tenantMiddleware,
  async (req, res) => {
    try {
      const User = getTenantUserModel(req.db);
getTenantDepartmentModel(req.db);
getTenantDesignationModel(req.db);
      // ✅ Only fetch employees belonging to this orgId
      const employees = await User.find({
        role: "employee",
        orgId: req.user.orgId
      }).populate("department", "name")
  .populate("designation", "name")
      .select("-password");

      res.json(employees);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  }
);

// view employee data
app.get(
  "/employee/:id",
  authenticate,
  verifyAdmin,
  tenantMiddleware,
  async (req, res) => {
    try {
      console.log("User:", req.user);
      console.log("DB:", req.db?.name);
      console.log("ID:", req.params.id);

      const User = getTenantUserModel(req.db);
      //add this --------------------------------------------------shivani 12
        getTenantDesignationModel(req.db);
        getTenantDepartmentModel(req.db);

      const employee = await User.findById(req.params.id)
        .populate("designation", "name")
        .populate("department", "name");
//end------------------------------------------------------------------
      console.log("Employee:", employee);

      if (!employee) {
        return res.status(404).json({ message: "Employee not found" });
      }

      res.json(employee);

    } catch (error) {
      console.error("FULL ERROR:", error);
      res.status(500).json({ message: error.message });
    }
  }
);




// update employee there own profile -----------------------------------------------------------------

app.put(
  "/employee/update-profile",
  authenticate,
  tenantMiddleware,
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "panCardPdf", maxCount: 1 },
    { name: "aadharCardPdf", maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      const User = getTenantUserModel(req.db);
      const user = await User.findById(req.user._id);

      if (!user) return res.status(404).json({ message: "User not found" });

      user.name = req.body.name || user.name;
      user.email = req.body.email || user.email;
      user.contact = req.body.contact || user.contact;
      // Update Current Address
      user.currentAddress = {
        street: req.body.street || user.currentAddress?.street,
        city: req.body.city || user.currentAddress?.city,
        state: req.body.state || user.currentAddress?.state,
        country: req.body.country || user.currentAddress?.country,
        pincode: req.body.pincode || user.currentAddress?.pincode,
      };
        if (req.body.removeImage === "true") {
          user.image = "";
        }

      if (req.files.image)
        user.image = req.files.image[0].filename;
     

      if (req.files.panCardPdf)
        user.panCardPdf = req.files.panCardPdf[0].filename;

      if (req.files.aadharCardPdf)
        user.aadharCardPdf = req.files.aadharCardPdf[0].filename;

      await user.save();

      res.json({ message: "Profile updated successfully" });

    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);



// update employee data by admin

app.put(
  "/employee/:id",
  authenticate,
  tenantMiddleware,
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "panCardPdf", maxCount: 1 },
    { name: "aadharCardPdf", maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      const { id } = req.params;
      const User = getTenantUserModel(req.db);

      const employee = await User.findById(id);
      if (!employee) {
        return res.status(404).json({ message: "Employee not found" });
      }

      const isAdmin = req.user.role === "admin";
      const isOwnProfile =
        req.user._id.toString() === employee._id.toString();

      if (!isAdmin && !isOwnProfile) {
        return res.status(403).json({
          message: "Not authorized"
        });
      }

      // Update normal fields
      // Basic fields (editable)
if (req.body.name) employee.name = req.body.name;
if (req.body.contact) employee.contact = req.body.contact;
if (req.body.gender) employee.gender = req.body.gender;
if (req.body.maritalStatus) employee.maritalStatus = req.body.maritalStatus;
if (req.body.salary) employee.salary = req.body.salary;
if (req.body.manager) employee.manager = req.body.manager;
if (req.body.panNumber) employee.panNumber = req.body.panNumber;
if (req.body.aadharNumber) employee.aadharNumber = req.body.aadharNumber;
if (req.body.dob) employee.dob = req.body.dob;
if (req.body.dateOfJoining) employee.dateOfJoining = req.body.dateOfJoining;

// Role change only by admin
      if ( req.body.role) {
        employee.role = req.body.role;
      }
     
      // Parse nested JSON safely
      if (req.body.currentAddress) {
        employee.currentAddress = JSON.parse(req.body.currentAddress);
      }
       

      if (req.body.permanentAddress) {
        employee.permanentAddress = JSON.parse(req.body.permanentAddress);
      }

      if (req.body.bankDetails) {
        employee.bankDetails = JSON.parse(req.body.bankDetails);
      }

      if (req.body.emergencyContacts) {
        employee.emergencyContacts = JSON.parse(req.body.emergencyContacts);
      }
      if (req.body.designation) {
      employee.designation = JSON.parse(req.body.designation);
    }

    if (req.body.department) {
      employee.department = JSON.parse(req.body.department);
    }

      // Handle files
      if (req.files?.image) {
        employee.image = req.files.image[0].filename;
      }

      if (req.files?.panCardPdf) {
        employee.panCardPdf = req.files.panCardPdf[0].filename;
      }

      if (req.files?.aadharCardPdf) {
        employee.aadharCardPdf =
          req.files.aadharCardPdf[0].filename;
      }

      await employee.save();

      res.json({
        message: "Employee updated successfully",
        employee
      });

    } catch (error) {
      console.error(error);
      res.status(500).json({ message: error.message });
    }
  }
);




app.post("/logout", authenticate, (req, res) => {
  res.status(200).json({ message: "Logged out successfully" });
});


// soft delete
app.patch("/delete-employee/:id", authenticate, verifyAdmin, tenantMiddleware, async (req, res) => {
  try {
    const User = getTenantUserModel(req.db);
    const updated = await User.findByIdAndUpdate(
      req.params.id,
      { isDeleted: true },
      { new: true }
    );
    res.json({ message: "Employee soft deleted", employee: updated });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// permannt delete
// DELETE /permanent-delete-employee/:id
app.delete("/permanent-delete-employee/:id",  authenticate,
  verifyAdmin,
  tenantMiddleware, async (req, res) => {
  const { id } = req.params;

  try {
     const User = getTenantUserModel(req.db); // ✅ FIX
    const employee = await User.findById(id);
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    // // Optional: Only allow permanent delete if employee is soft deleted
    // if (!employee.isDeleted) {
    //   return res.status(400).json({ message: "Employee must be soft deleted first" });
    // }

    await User.findByIdAndDelete(id);

    res.json({ message: "Employee permanently deleted" });
  } catch (err) {
    console.error("Permanent delete error:", err);
    res.status(500).json({ message: "Server error" });
  }
});



















const { getTenantDepartmentModel } = require("./models/tenant/tenantDepartment");

app.post(
  "/create-department",
  authenticate,
  verifyAdmin,
  tenantMiddleware,
  async (req, res) => {
    try {
      const { name, description } = req.body;

      if (!name) {
        return res.status(400).json({ message: "Department name required" });
      }

      // 🔎 Debug (you can remove later)
      console.log("Logged in user:", req.user);

      const Department = getTenantDepartmentModel(req.db);

      // Prevent duplicate inside same org
      const existing = await Department.findOne({
        name,
        orgId: req.user.orgId,
      });

      if (existing) {
        return res.status(400).json({ message: "Department already exists" });
      }

      const department = new Department({
        name,
        description,
        orgId: req.user.orgId,
        createdBy: req.user._id,   // ✅ IMPORTANT FIX
      });

      await department.save();

      res.status(201).json({
        message: "Department created successfully",
        department,
      });

    } catch (err) {
      console.error("Create department error:", err);
      res.status(500).json({ message: "Server error" });
    }
  }
);

app.get(
  "/departments",
  authenticate,
  verifyAdmin,
  tenantMiddleware,
  async (req, res) => {
    try {
      const Department = getTenantDepartmentModel(req.db);

      // 🔐 Only fetch departments of logged-in user's org
      const departments = await Department.find({
        orgId: req.user.orgId,
      }).sort({ createdAt: -1 });

      res.json(departments);
    } catch (err) {
      console.error("Fetch departments error:", err);
      res.status(500).json({ message: "Server error" });
    }
  }
);

app.delete(
  "/departments/:id",
  authenticate,
  verifyAdmin,
  tenantMiddleware,
  async (req, res) => {
    try {
      const Department = getTenantDepartmentModel(req.db);

      const department = await Department.findOneAndDelete({
        _id: req.params.id,
        orgId: req.user.orgId, // 🔐 important (org protection)
      });

      if (!department) {
        return res.status(404).json({
          message: "Department not found or not authorized",
        });
      }

      res.json({ message: "Department deleted successfully" });
    } catch (err) {
      console.error("Delete department error:", err);
      res.status(500).json({ message: "Server error" });
    }
  }
);


// designation
const {getTenantDesignationModel}=require("./models/tenant/tenantDesignation")
app.post(
  "/designations",
  authenticate,
  verifyAdmin,
  tenantMiddleware,
  async (req, res) => {
    try {
      const { name, departmentId } = req.body;

      const Department = getTenantDepartmentModel(req.db);
      const Designation = getTenantDesignationModel(req.db);

      // 🔐 Check department belongs to same org
      const department = await Department.findOne({
        _id: departmentId,
        orgId: req.user.orgId,
      });

      if (!department) {
        return res.status(404).json({
          message: "Department not found or unauthorized",
        });
      }

      const designation = await Designation.create({
        name,
        departmentId,
        orgId: req.user.orgId,
      });

      res.json({
        message: "Designation created successfully",
        designation,
      });
    } catch (err) {
      console.error("Create designation error:", err);
      res.status(500).json({ message: "Server error" });
    }
  }
);

app.get(
  "/departments-with-designations",
  authenticate,
  verifyAdmin,
  tenantMiddleware,
  async (req, res) => {
    try {
      const Department = getTenantDepartmentModel(req.db);
      const Designation = getTenantDesignationModel(req.db);

      const departments = await Department.find({
        orgId: req.user.orgId,
      }).lean();

      const departmentIds = departments.map((d) => d._id);

      const designations = await Designation.find({
        departmentId: { $in: departmentIds },
        orgId: req.user.orgId,
      }).lean();

      const result = departments.map((dept) => ({
        ...dept,
        designations: designations.filter(
          (des) =>
            des.departmentId.toString() === dept._id.toString()
        ),
      }));

      res.json(result);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  }
);



/* =========================
   UPDATE OFFICE LOCATION
========================= */
app.put("/organization/:orgCode/location", async (req, res) => {
  try {

    const orgCode = req.params.orgCode;

    const {
      latitude,
      longitude,
      radius,
      address,
      city,
      district,
      state,
      country,
      postalCode
    } = req.body;

    const org = await Organization.findOne({ orgCode });

    if (!org) {
      return res.status(404).json({ message: "Organization not found" });
    }

    org.officeLocation = {
      latitude,
      longitude,
      radius,
      address: {
        city,
        district,
        state,
        country,
        postalCode,
        fullAddress: address
      }
    };

    await org.save();

    res.json({
      message: "Office location updated successfully",
      organization: org
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// Distance Calculation (Geo-fencing)
function getDistanceFromLatLonInMeters(lat1, lon1, lat2, lon2) {

  const R = 6371000;

  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;

  const a =
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI/180) *
    Math.cos(lat2 * Math.PI/180) *
    Math.sin(dLon/2) *
    Math.sin(dLon/2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

  return R * c;
}



const { getTenantHolidayModel } = require("./models/tenant/tenantHoliday");
app.post(
  "/holidays",
  authenticate,
  verifyAdmin,
  tenantMiddleware,
  async (req, res) => {
    try {

      const { title, date, type, description } = req.body;

      if (!title || !date) {
        return res.status(400).json({ message: "Title and date required" });
      }

      const Holiday = getTenantHolidayModel(req.db);

      const holiday = await Holiday.create({
        title,
        date,
        type,
        description,
        orgId: req.user.orgId,
        createdBy: req.user._id
      });

      res.status(201).json({
        message: "Holiday created",
        holiday
      });

    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  }
);

app.get(
  "/holidays",
  authenticate,
  tenantMiddleware,
  async (req, res) => {
    try {

      const Holiday = getTenantHolidayModel(req.db);

      const holidays = await Holiday.find({
        orgId: req.user.orgId
      }).sort({ date: 1 });

      res.json(holidays);

    } catch (err) {
      res.status(500).json({ message: "Server error" });
    }
  }
);

const {getTenantEventModel}=require('./models/tenant/tenantEvent')
app.post(
  "/events",
  authenticate,
  verifyAdmin,
  tenantMiddleware,
  async (req, res) => {
    try {

      const { title, description, eventDate, startTime, endTime, location } = req.body;

      const Event = getTenantEventModel(req.db);

      const event = await Event.create({
        title,
        description,
        eventDate,
        startTime,
        endTime,
        location,
        orgId: req.user.orgId,
        createdBy: req.user._id
      });

      res.status(201).json({
        message: "Event created",
        event
      });

    } catch (err) {
      res.status(500).json({ message: "Server error" });
    }
  }
);

// app.get(
//   "/events",
//   authenticate,
//   tenantMiddleware,
//   async (req, res) => {
//     try {

//       const Event = getTenantEventModel(req.db);

//       const events = await Event.find({
//         orgId: req.user.orgId
//       }).sort({ eventDate: 1 });

//       res.json(events);

//     } catch (err) {
//       res.status(500).json({ message: "Server error" });
//     }
//   }
// );


app.get(
  "/events",
  authenticate,
  tenantMiddleware,
  async (req, res) => {
    try {

      const Event = getTenantEventModel(req.db);
      const User = getTenantUserModel(req.db);

      /* ------------------------
         1️⃣ Get Custom Events
      ------------------------ */
      const events = await Event.find({
        orgId: req.user.orgId
      }).lean();

      /* ------------------------
         2️⃣ Get Employees
      ------------------------ */
      const employees = await User.find({
        role: "employee",
        orgId: req.user.orgId
      }).lean();

      const today = new Date();
      const currentMonth = today.getMonth() + 1;

      let specialEvents = [];

      employees.forEach(emp => {

        /* ------------------------
           Birthday
        ------------------------ */
        if (emp.dob) {

          const dob = new Date(emp.dob);

          if (dob.getMonth() + 1 === currentMonth) {

            specialEvents.push({
              title: `${emp.name} Birthday 🎂`,
              eventDate: new Date(
                today.getFullYear(),
                dob.getMonth(),
                dob.getDate()
              ),
              startTime: "",
              endTime: "",
              location: "",
              description: "Employee Birthday",
              type: "birthday"
            });

          }
        }

        /* ------------------------
           Work Anniversary
        ------------------------ */
        if (emp.dateOfJoining) {

          const doj = new Date(emp.dateOfJoining);

          if (doj.getMonth() + 1 === currentMonth) {

            specialEvents.push({
              title: `${emp.name} Work Anniversary 🎉`,
              eventDate: new Date(
                today.getFullYear(),
                doj.getMonth(),
                doj.getDate()
              ),
              startTime: "",
              endTime: "",
              location: "",
              description: "Work Anniversary",
              type: "anniversary"
            });

          }

        }

      });

      /* ------------------------
         3️⃣ Merge All Events
      ------------------------ */
      const allEvents = [...events, ...specialEvents];

      allEvents.sort((a, b) => new Date(a.eventDate) - new Date(b.eventDate));

      res.json(allEvents);

    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  }
);
//add this -----------------------------------------shivani 12
app.put(
  "/admin/update-profile",
  authMiddleware,
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "panCardPdf", maxCount: 1 },
    { name: "aadharCardPdf", maxCount: 1 }
  ]),
  async (req, res) => {
    try {

      const admin = await MasterUser.findById(req.user._id);

      if (!admin) {
        return res.status(404).json({ message: "Admin not found" });
      }

      admin.name = req.body.name || admin.name;
      admin.email = req.body.email || admin.email;
      admin.contact = req.body.contact || admin.contact;
      if (req.body.removeImage === "true") {
          admin.image = "";
        }

      if (req.files?.image) {
        admin.image = req.files.image[0].filename;
      }

      if (req.files?.panCardPdf) {
        admin.panCardPdf = req.files.panCardPdf[0].filename;
      }

      if (req.files?.aadharCardPdf) {
        admin.aadharCardPdf = req.files.aadharCardPdf[0].filename;
      }

      await admin.save();

      res.json({
        message: "Admin profile updated successfully",
        admin
      });

    } catch (error) {
      console.error(error);
      res.status(500).json({ message: error.message });
    }
  }
);

{/*
app.put(
  "/organization/logo",
  authenticate,
  verifyAdmin,
  upload.single("logo"),
  async (req, res) => {
    try {

      if (!req.file) {
        return res.status(400).json({
          message: "No logo uploaded"
        });
      }

      const orgId = req.user.orgId;

      const org = await Organization.findById(orgId);

      if (!org) {
        return res.status(404).json({
          message: "Organization not found"
        });
      }

      org.logo = req.file.filename;

      await org.save();

      res.json({
        message: "Logo uploaded successfully",
        logo: org.logo
      });

    } catch (error) {
      console.log("UPLOAD ERROR:", error);
      res.status(500).json({
        message: "Upload failed"
      });
    }
  }
);
 */}

app.put(
  "/organization/logo",
  authenticate,
  verifyAdmin,
  upload.single("logo"),
  async (req, res) => {
    try {

      if (!req.file) {
        return res.status(400).json({
          message: "No logo uploaded"
        });
      }

      const orgId = req.user.orgId;

      const org = await Organization.findById(orgId);

      if (!org) {
        return res.status(404).json({
          message: "Organization not found"
        });
      }

      // Replace old logo with new one
      org.logo = req.file.filename;

      await org.save();

      res.json({
        message: "Logo updated successfully",
        logo: org.logo
      });

    } catch (error) {
      console.log("UPLOAD ERROR:", error);
      res.status(500).json({
        message: "Upload failed"
      });
    }
  }
);
{/* 410 line me api
app.get("/organization/logo", authenticate, async (req, res) => {
  try {

    console.log("USER FROM TOKEN:", req.user);

    const { _id, role, dbName } = req.user;
    let orgId;

    if (role === "admin") {
      const admin = await MasterUser.findById(_id);
      console.log("ADMIN:", admin);
      orgId = admin.orgId;
    }

    if (role === "employee") {
      const tenantDB = await getTenantDB(dbName);
      const User = getTenantUserModel(tenantDB);

      const employee = await User.findById(_id);
      console.log("EMPLOYEE:", employee);
      orgId = employee.orgId;
    }

    const org = await Organization.findById(orgId);

    console.log("ORG:", org);

    res.json({ logo: org.logo });

  } catch (err) {
    console.error(err);
  }
});
*/}
/* =========================
   SERVER START
========================= */
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
