
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

// Middleware
const { protect } = require("./middleware/authMiddleware");

// Routes
const authRoutes = require("./routes/authRoutes");
const propertyRoutes = require("./routes/properties");
const leadRoutes = require("./routes/leads");
const meetingRoutes = require("./routes/meetings");
const brokerRoutes = require("./routes/brokerRoutes");
const customerRoutes = require("./routes/customer/customerRoutes");
const sellPropertyRoutes = require("./routes/sellPropertyRoutes");
const enquiryRoutes = require("./routes/enquiryRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const newProjectRoutes = require("./routes/newProjectRoutes");
const adminRoutes = require("./routes/admin/adminRoutes");

// Developer routes
const teamRoutes = require("./routes/developer/teamRoutes");
const projectRoutes = require("./routes/developer/projectRoutes");
const developerLeadRoutes = require("./routes/developer/developerLeadRoutes");
const developerMeetingRoutes = require("./routes/developer/developerMeetingRoutes");
const developerPropertyRoutes = require("./routes/developer/developerPropertyRoutes");
const developerBookingRoutes = require("./routes/developer/developerBookingRoutes");
const developerPaymentRoutes = require("./routes/developer/developerPaymentRoutes");
const developerNotificationRoutes = require("./routes/developer/developerNotificationRoutes");
const developerRoutes = require("./routes/developer/developerRoutes");

// Load environment variables
dotenv.config();

// ✅ Connect to MongoDB using env variable
mongoose
  .connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Initialize Express
const app = express();

// Allowed origins
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "http://127.0.0.1:5173",
  "http://127.0.0.1:5174",
  "https://www.spaceswala.com",
  "https://spaceswala.com",
];

// ✅ Middleware setup
app.use(express.json());
app.use(
<<<<<<< HEAD
    cors({
        origin: ["http://localhost:5173"], // your frontend URL
        credentials: true,
    })
=======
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
>>>>>>> 138cccd01bcfe2e3964ec68a35540a2b3dcc361e
);

// ✅ Static file serving (uploads)
app.use("/uploads", express.static("uploads"));

// ✅ Routes
const authRoutes = require("./routes/authRoutes");
const propertyRoutes = require("./routes/properties");
const leadRoutes = require("./routes/leads");
const meetingRoutes = require("./routes/meetings");
const brokerRoutes = require("./routes/brokerRoutes");
const customerRoutes = require("./routes/customer/customerRoutes");
const sellPropertyRoutes = require("./routes/sellPropertyRoutes");
const paymentRoutes = require("./routes/paymentRoutes");

// Developer routes
const developerRoutes = require("./routes/developer/developerRoutes");
const teamRoutes = require("./routes/developer/teamRoutes");
const projectRoutes = require("./routes/developer/projectRoutes");
const developerLeadRoutes = require("./routes/developer/developerLeadRoutes");
const developerMeetingRoutes = require("./routes/developer/developermeetingRoutes");
const developerPropertyRoutes = require("./routes/developer/developerPropertyRoutes");
const developerBookingRoutes = require("./routes/developer/developerBookingRoutes");
const developerPaymentRoutes = require("./routes/developer/developerPaymentRoutes");
const developerNotificationRoutes = require("./routes/developer/developerNotificationRoutes");


// ✅ Admin routes
const adminRoutes = require("./routes/admin/adminRoutes");

// ✅ Register Routes
app.use("/api/auth", authRoutes);
app.use("/api/sell-property", sellPropertyRoutes);
app.use("/api/properties", propertyRoutes);
app.use("/api/broker", protect, brokerRoutes);
app.use("/api/leads", protect, leadRoutes);
app.use("/api/meetings", protect, meetingRoutes);
app.use("/api/customer", protect, customerRoutes);
app.use("/api/sellproperty", sellPropertiesRoutes);
app.use("/api/luxuryproperty", luxuryPropertyRoutes);

app.use("/api/enquiries", enquiryRoutes);
// app.use("/api/payment", paymentRoutes);
app.use("/api/newprojects", newProjectRoutes);

// ✅ Developer Panel Routes
app.use("/api/developer/team", teamRoutes);
app.use("/api/developer/projects", projectRoutes);
app.use("/api/developer/developerleads", developerLeadRoutes);
app.use("/api/developer/developermeetings", developermeetingRoutes);
app.use("/api/developer/developerproperties", developerPropertyRoutes);
app.use("/api/developer/developerbookings", developerBookingRoutes);
app.use("/api/developer/developerpayments", developerPaymentRoutes);
app.use("/api/developer/developernotifications", developerNotificationRoutes);
app.use("/api/developer/developers", developerRoutes);

// ✅ Protected Profile Route
app.get("/api/auth/profile", protect, (req, res) => {
    res.json({
        success: true,
        message: "User profile loaded successfully",
        user: req.user,
    });
});

// ✅ Admin Routes (Protected)
// app.use("/api/admin", protect, adminRoutes);

// Health check route
app.get("/api/health", (req, res) => {
    res.json({
        status: "OK",
        message: "Server is running",
        timestamp: new Date().toISOString(),
    });
});

// ✅ Global Error Handler
app.use((err, req, res, next) => {
    console.error("❌ Server Error:", err.stack);
        res.status(err.status || 500).json({
        success: false,
        message: err.message || "Internal Server Error",
    });
});

// ✅ Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
