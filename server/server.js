const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const { protect } = require("./middleware/authMiddleware");

// Load environment variables
dotenv.config();

// ✅ Connect MongoDB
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

app.use(express.json());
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

/* =======================
   ✅ Static Uploads
======================= */
app.use("/uploads", express.static("uploads"));

/* =======================
   ✅ Import Routes
======================= */

// General Routes
const authRoutes = require("./routes/authRoutes");
const propertyRoutes = require("./routes/properties");
const leadRoutes = require("./routes/leads");
const meetingRoutes = require("./routes/meetings");
const brokerRoutes = require("./routes/brokerRoutes");
const customerRoutes = require("./routes/customer/customerRoutes");

// ✅ ONLY correct file (this exists)
const sellPropertyRoutes = require("./routes/sellPropertyRoutes");

const paymentRoutes = require("./routes/paymentRoutes");
const enquiryRoutes = require("./routes/enquiryRoutes");
const newProjectRoutes = require("./routes/newProjectRoutes");

// ✅ FIXED (removed wrong absolute path)
// const enquiryRoutes = require("./routes/enquiryRoutes");    UK

// ✅ These must exist in routes folder
const luxuryProperties = require("./routes/luxuryProperties");
// const newProjectRoutes = require("./routes/newProjectRoutes");    UK 

// Developer routes
const developerRoutes = require("./routes/developer/developerRoutes");
const teamRoutes = require("./routes/developer/teamRoutes");
const projectRoutes = require("./routes/developer/projectRoutes");
const developerLeadRoutes = require("./routes/developer/developerLeadRoutes");
const developermeetingRoutes = require("./routes/developer/developermeetingRoutes");
const developerPropertyRoutes = require("./routes/developer/developerPropertyRoutes");
const developerBookingRoutes = require("./routes/developer/developerBookingRoutes");
const developerPaymentRoutes = require("./routes/developer/developerPaymentRoutes");
const developerNotificationRoutes = require("./routes/developer/developerNotificationRoutes");

// ✅ Admin routes
const adminRoutes = require("./routes/admin/adminRoutes");

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// ✅ Register Routes
app.use("/api/auth", authRoutes);
app.use("/api/sell-properties", sellPropertyRoutes);     //UK
app.use("/api/properties", propertyRoutes);      //UK
// app.use("/api/properties:id", propertyRoutes);    UK


// Protected Routes
app.use("/api/broker", protect, brokerRoutes);
app.use("/api/leads", protect, leadRoutes);
app.use("/api/meetings", protect, meetingRoutes);
app.use("/api/customer", protect, customerRoutes);

app.use("/api/luxuryproperties", luxuryProperties);
app.use("/api/enquiries", enquiryRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/newprojects", newProjectRoutes);

// Developer routes
// app.use("/api/developer/team", teamRoutes);
// app.use("/api/developer/projects", projectRoutes);
// app.use("/api/developer/developerleads", developerLeadRoutes);
// app.use("/api/developer/developermeetings", developerMeetingRoutes);
app.use("/api/sellproperty", protect, sellPropertyRoutes);
app.use("/api/payments", protect, paymentRoutes);

// Developer Panel
app.use("/api/developer/team", teamRoutes);
app.use("/api/developer/projects", projectRoutes);
app.use("/api/developer/developerleads", developerLeadRoutes);
app.use("/api/developer/developermeetings", developermeetingRoutes); // ✅ FIXED variable name
app.use("/api/developer/developerproperties", developerPropertyRoutes);
app.use("/api/developer/developerbookings", developerBookingRoutes);
app.use("/api/developer/developerpayments", developerPaymentRoutes);
app.use("/api/developer/developernotifications", developerNotificationRoutes);
app.use("/api/developer/developers", developerRoutes);

// Admin
app.use("/api/admin", adminRoutes);

// Profile Route
app.get("/api/auth/profile", protect, (req, res) => {
  res.json({
    success: true,
    message: "User profile loaded successfully",
    user: req.user,
  });
});

// ✅ Health check route
app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Server is running",
    timestamp: new Date().toISOString(),
  });
});

// ✅ Global error handler
app.use((err, req, res, next) => {
  console.error("❌ Server Error:", err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

// ✅ Start Server
/* =======================
   ✅ Root Test Route
======================= */
app.get("/", (req, res) => {
  res.send("🚀 Spaceswala backend running successfully!");
});

/* =======================
   ✅ Start Server
======================= */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});

