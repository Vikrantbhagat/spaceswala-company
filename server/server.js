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






// Load environment variables
dotenv.config();

// Initialize Express
const app = express();

// Middleware setup
app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:5173"], // your frontend URL
    credentials: true,
  })
);

// MongoDB connection
mongoose
  .connect("mongodb://127.0.0.1:27017/spaceswala", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Serve static files
app.use("/uploads", express.static("uploads"));

// Main API routes
app.use("/api/auth", authRoutes);
app.use("/api/properties", propertyRoutes);
app.use("/api/broker", protect, brokerRoutes);
app.use("/api/leads", protect, leadRoutes);
app.use("/api/meetings", protect, meetingRoutes);
app.use("/api/customer", protect, customerRoutes);
app.use("/api/sellproperty", protect, sellPropertyRoutes);
app.use("/api/payments", protect, paymentRoutes);

// Developer panel routes
app.use("/api/developer/team", teamRoutes);
app.use("/api/developer/projects", projectRoutes);
app.use("/api/developer/developerleads", developerLeadRoutes);
app.use("/api/developer/developermeetings", developerMeetingRoutes);
app.use("/api/developer/developerproperties", developerPropertyRoutes);


app.use("/api/developer/developerbookings", developerBookingRoutes);
app.use("/api/developer/developerpayments", developerPaymentRoutes);

app.use("/api/developer/developernotifications", developerNotificationRoutes);

app.use("/api/developer/developers", developerRoutes);

// Profile (protected)
app.get("/api/auth/profile", protect, (req, res) => {
  res.json({
    success: true,
    message: "User profile loaded successfully",
    user: req.user,
  });
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Server is running",
    timestamp: new Date().toISOString(),
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("❌ Server Error:", err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
