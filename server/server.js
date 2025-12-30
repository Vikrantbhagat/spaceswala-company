const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const { protect } = require("./middleware/authMiddleware");

// Load env variables
dotenv.config();

// Connect DB
connectDB();

const app = express();

/* =======================
   ✅ CORS Configuration
======================= */
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "http://127.0.0.1:5173",
  "http://127.0.0.1:5174",
  "https://www.spaceswala.com",
  "https://spaceswala.com",
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        console.warn("❌ CORS blocked for origin:", origin);
        callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

/* =======================
   ✅ Static Folder
======================= */
app.use("/uploads", express.static("uploads"));

/* =======================
   ✅ Import Routes
======================= */
const authRoutes = require("./routes/authRoutes");
const propertyRoutes = require("./routes/properties");
const leadRoutes = require("./routes/leads");
const meetingRoutes = require("./routes/meetings");
const brokerRoutes = require("./routes/brokerRoutes");
const customerRoutes = require("./routes/customer/customerRoutes");
const sellPropertyRoutes = require("./routes/sellPropertyRoutes");
// const enquiryRoutes = require("./routes/enquiryRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const enquiryRoutes = require("./routes/enquiryRoutes");
const newProjectRoutes = require("./routes/newProjectRoutes");
const rentPropertyRoutes = require("./routes/rentPropertyRoutes");
const commercialPropertyRoutes = require("./routes/commercialPropertyRoutes");

// const commercialPropertyRoutes = require("./routes/commercialPropertyRoutes");

// ✅ FIXED (removed wrong absolute path)
// const enquiryRoutes = require("./routes/enquiryRoutes");    UK

// ✅ These must exist in routes folder
const luxuryProperties = require("./routes/luxuryProperties");
// const newProjectRoutes = require("./routes/newProjectRoutes");    UK 
//const luxuryProperties = require("./routes/luxuryProperties");
//const newProjectRoutes = require("./routes/newProjectRoutes");
const sellProperties = require("./routes/sellProperties");

// Developer routes
// ✅ Developer routes
const developerRoutes = require("./routes/developer/developerRoutes");
const teamRoutes = require("./routes/developer/teamRoutes");
const projectRoutes = require("./routes/developer/projectRoutes");
const developerLeadRoutes = require("./routes/developer/developerLeadRoutes");
const developermeetingRoutes = require("./routes/developer/developermeetingRoutes");
const developerPropertyRoutes = require("./routes/developer/developerPropertyRoutes");
const developerBookingRoutes = require("./routes/developer/developerBookingRoutes");
const developerPaymentRoutes = require("./routes/developer/developerPaymentRoutes");
const developerNotificationRoutes = require("./routes/developer/developerNotificationRoutes");


// Admin
const adminRoutes = require("./routes/admin/adminRoutes");

/* =======================
   ✅ Register Routes
======================= */

/* Public */
app.use("/api/auth", authRoutes);
app.use("/api/properties", propertyRoutes);
app.use("/api/luxuryproperties", luxuryProperties);
app.use("/api/enquiries", enquiryRoutes);
app.use("/api/newprojects", newProjectRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/createproperty", sellProperties)
app.use("/api/rentproperties", rentPropertyRoutes);
app.use("/api/commercialproperties", commercialPropertyRoutes);

/* Protected */
app.use("/api/broker", protect, brokerRoutes);
app.use("/api/properties", protect, propertyRoutes);
app.use("/api/leads", protect, leadRoutes);
app.use("/api/meetings", protect, meetingRoutes);
app.use("/api/customer", protect, customerRoutes);
app.use("/api/sellproperty", sellPropertyRoutes);
app.use("/api/luxuryproperties", luxuryProperties);
app.use("/api/enquiries", enquiryRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/newprojects", newProjectRoutes);

// Developer routes
// app.use("/api/developer/team", teamRoutes);
// app.use("/api/developer/projects", projectRoutes);
// app.use("/api/developer/developerleads", developerLeadRoutes);
// app.use("/api/developer/developermeetings", developerMeetingRoutes);
app.use("/api/sellproperty", sellPropertyRoutes);
app.use("/api/payments", protect, paymentRoutes);

// Developer protect

app.use("/api/developer/team", teamRoutes);
app.use("/api/developer/projects", projectRoutes);
app.use("/api/developer/developerleads", developerLeadRoutes);
app.use("/api/developer/developermeetings", developermeetingRoutes);
app.use("/api/developer/developerproperties", developerPropertyRoutes);
app.use("/api/developer/developerbookings", developerBookingRoutes);
app.use("/api/developer/developerpayments", developerPaymentRoutes);
app.use("/api/developer/developernotifications", developerNotificationRoutes);
app.use("/api/developer/developers", developerRoutes);

// app.use("/api/commercialproperties", commercialPropertyRoutes);

// Admin
app.use("/api/admin", adminRoutes);

/* =======================
   ✅ Profile (Protected)
======================= */
app.get("/api/auth/profile", protect, (req, res) => {
  res.json({
    success: true,
    message: "User profile loaded successfully",
    user: req.user,
  });
});

/* =======================
   ✅ Health Check
======================= */
app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Server is running",
    timestamp: new Date().toISOString(),
  });
});

/* =======================
   ✅ Root Route
======================= */
app.get("/", (req, res) => {
  res.send("🚀 Spaceswala backend running successfully!");
});

/* =======================
   ✅ Global Error Handler
======================= */
app.use((err, req, res, next) => {
  console.error("❌ Server Error:", err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

/* =======================
   ✅ Start Server
======================= */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});