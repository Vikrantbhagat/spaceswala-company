const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const cors = require("cors");
const { protect } = require("./middleware/authMiddleware");

// Import route files
const authRoutes = require("./routes/authRoutes");
const propertyRoutes = require("./routes/properties");
const leadRoutes = require("./routes/leads");
const meetingRoutes = require("./routes/meetings");
const brokerRoutes = require("./routes/brokerRoutes");
const customerRoutes = require("./routes/customer/customerRoutes");

// developer ;
const teamRoutes = require("./routes/developer/teamRoutes");
const projectRoutes = require("./routes/developer/projectRoutes");
const developerLeadRoutes = require("./routes/developer/developerLeadRoutes");
const developermeetingRoutes = require("./routes/developer/developermeetingRoutes");
const developerPropertyRoutes = require("./routes/developer/developerPropertyRoutes");
const developerBookingRoutes = require("./routes/developer/developerBookingRoutes");
const developerPaymentRoutes = require("./routes/developer/developerPaymentRoutes");
const developerNotificationRoutes = require("./routes/developer/developerNotificationRoutes");


// Load env vars - MUST be before connectDB
dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// Connect to Database
connectDB();

// Public Auth routes
app.use("/api/auth", authRoutes);

// Protected routes
app.use("/api/broker", protect, brokerRoutes);
app.use("/api/properties", protect, propertyRoutes);
app.use("/api/leads", protect, leadRoutes);
app.use("/api/meetings", protect, meetingRoutes);
app.use("/api/customer", protect, customerRoutes); // Add this line


// Developer panel routes
app.use("/api/developer/team", teamRoutes);
app.use("/api/developer/projects", projectRoutes);
app.use("/api/developer/developerleads", developerLeadRoutes);
app.use("/api/developer/developermeetings", developermeetingRoutes);
app.use("/api/developer/developerproperties", developerPropertyRoutes);
app.use("/api/developer/developerbookings", developerBookingRoutes);
app.use("/api/developer/developerpayments", developerPaymentRoutes);
app.use("/api/developer/developernotifications", developerNotificationRoutes);

// Health check route
app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Server is running",
    timestamp: new Date().toISOString(),
  });
});

// Error handler middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    message: err.message || "Server Error",
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
