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
const sellPropertyRoutes = require("./routes/sellPropertyRoutes.js");
const enquiryRoutes = require("./routes/enquiryRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const newProjectRoutes = require("./routes/newProjectRoutes");


// Load env vars
dotenv.config();

// Connect to database
connectDB();

// Initialize Express
const app = express();

// ✅ Allow multiple frontend origins (fixes 5173/5174 mismatch)
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "http://127.0.0.1:5173",
  "http://127.0.0.1:5174",
  "https://spaceswala.com" // Optional: add your production domain here
];

// Middleware
app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:5173"], // your frontend URL
    credentials: true,
  })
);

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

// Serve static files
app.use("/uploads", express.static("uploads"));

// Main API routes
app.use("/api/auth", authRoutes);
app.use("/api/properties", propertyRoutes);
app.use("/api/broker", protect, brokerRoutes);
app.use("/api/leads", protect, leadRoutes);
app.use("/api/meetings", protect, meetingRoutes);
app.use("/api/customer", protect, customerRoutes);
app.use("/api/enquiries", enquiryRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/newprojects", newProjectRoutes);
app.use("/api/sell-property", sellPropertyRoutes);

// Health check route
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
