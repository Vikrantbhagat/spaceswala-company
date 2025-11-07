const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const cors = require("cors");
const { protect } = require("./middleware/authMiddleware");

// Import routes
const authRoutes = require("./routes/authRoutes");
const propertyRoutes = require("./routes/properties");
const leadRoutes = require("./routes/leads");
const meetingRoutes = require("./routes/meetings");
const brokerRoutes = require("./routes/brokerRoutes");
const customerRoutes = require("./routes/customer/customerRoutes");
const sellPropertiesRoutes = require("./routes/sellProperties");
const luxuryPropertyRoutes = require("./routes/luxuryProperties");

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
app.use(express.json());

// ✅ CORS setup
app.use(
    cors({
        origin: ["http://localhost:5173"], // your frontend URL
        credentials: true,
    })
);

// ✅ Connect DB
connectDB();

// ✅ API Routes
app.use("/api/auth", authRoutes);
app.use("/api/broker", protect, brokerRoutes);
app.use("/api/properties", protect, propertyRoutes);
app.use("/api/leads", protect, leadRoutes);
app.use("/api/meetings", protect, meetingRoutes);
app.use("/api/customer", protect, customerRoutes);
app.use("/api/sellproperty", sellPropertiesRoutes);
app.use("/api/luxuryproperty", luxuryPropertyRoutes);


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

// ✅ Profile route
app.get("/api/auth/profile", protect, (req, res) => {
    res.json({
        success: true,
        message: "User profile loaded successfully",
        user: req.user,
    });
});

// ✅ Health Check

app.get("/api/health", (req, res) => {
    res.json({
        status: "OK",
        message: "Server is running",
        timestamp: new Date().toISOString(),
    });
});

// ✅ Error handler
app.use((err, req, res, next) => {
    console.error("❌ Server Error:", err.stack);
        res.status(err.status || 500).json({
        success: false,
        message: err.message || "Internal Server Error",
    });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
