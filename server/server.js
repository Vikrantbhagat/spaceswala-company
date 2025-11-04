// // ✅ Import core dependencies
// import express from "express";
// import mongoose from "mongoose";
// import dotenv from "dotenv";
// import cors from "cors";

<<<<<<< HEAD
// // ✅ Import middleware and routes
// import { protect } from "./middleware/authMiddleware.js";
// import authRoutes from "./routes/authRoutes.js";
// import propertyRoutes from "./routes/propertyRoutes.js"; // property routes
// import leadRoutes from "./routes/leads.js";
// import meetingRoutes from "./routes/meetings.js";
// import brokerRoutes from "./routes/brokerRoutes.js";
// import customerRoutes from "./routes/customer/customerRoutes.js";
=======
// Import route files
const authRoutes = require("./routes/authRoutes");
const propertyRoutes = require("./routes/properties");
const leadRoutes = require("./routes/leads");
const meetingRoutes = require("./routes/meetings");
const brokerRoutes = require("./routes/brokerRoutes");
const customerRoutes = require("./routes/customer/customerRoutes");
const sellPropertyRoutes =require ("./routes/sellPropertyRoutes.js");
const paymentRoutes = require("./routes/paymentRoutes");
>>>>>>> 2caa1dc009953c6abbe4a38a0c0b173f1ea3fcee

// // ✅ Developer routes
// import teamRoutes from "./routes/developer/teamRoutes.js";
// import projectRoutes from "./routes/developer/projectRoutes.js";
// import developerLeadRoutes from "./routes/developer/developerLeadRoutes.js";
// import developerMeetingRoutes from "./routes/developer/developerMeetingRoutes.js";
// import developerPropertyRoutes from "./routes/developer/developerPropertyRoutes.js";
// import developerBookingRoutes from "./routes/developer/developerBookingRoutes.js";
// import developerPaymentRoutes from "./routes/developer/developerPaymentRoutes.js";
// import developerNotificationRoutes from "./routes/developer/developerNotificationRoutes.js";

// // ✅ Load environment variables
// dotenv.config();

// // ✅ Initialize Express app
// const app = express();

// // ✅ Middleware setup
// app.use(express.json());
// app.use(
//   cors({
//     origin: ["http://localhost:5173"], // your frontend URL
//     credentials: true,
//   })
// );

// // ✅ Connect MongoDB
// mongoose
//   .connect("mongodb://127.0.0.1:27017/spaceswala", {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
//   })
//   .then(() => console.log("✅ MongoDB connected"))
//   .catch((err) => console.error("❌ MongoDB connection error:", err));

// // ✅ Serve static uploads folder (for images)
// app.use("/uploads", express.static("uploads"));

// // ✅ Main API routes
// app.use("/api/auth", authRoutes);
// app.use("/api/broker", protect, brokerRoutes);
// app.use("/api/properties", propertyRoutes); // property routes (no auth for fetching)
// app.use("/api/leads", protect, leadRoutes);
// app.use("/api/meetings", protect, meetingRoutes);
// app.use("/api/customer", protect, customerRoutes);

// // ✅ Developer panel routes
// app.use("/api/developer/team", teamRoutes);
// app.use("/api/developer/projects", projectRoutes);
// app.use("/api/developer/developerleads", developerLeadRoutes);
// app.use("/api/developer/developermeetings", developerMeetingRoutes);
// app.use("/api/developer/developerproperties", developerPropertyRoutes);
// app.use("/api/developer/developerbookings", developerBookingRoutes);
// app.use("/api/developer/developerpayments", developerPaymentRoutes);
// app.use("/api/developer/developernotifications", developerNotificationRoutes);

// // ✅ Profile route (protected)
// app.get("/api/auth/profile", protect, (req, res) => {
//   res.json({
//     success: true,
//     message: "User profile loaded successfully",
//     user: req.user,
//   });
// });

// // ✅ Health Check route
// app.get("/api/health", (req, res) => {
//   res.json({
//     status: "OK",
//     message: "Server is running",
//     timestamp: new Date().toISOString(),
//   });
// });

// // ✅ Error Handler
// app.use((err, req, res, next) => {
//   console.error("❌ Server Error:", err.stack);
//   res.status(err.status || 500).json({
//     success: false,
//     message: err.message || "Internal Server Error",
//   });
// });

// // ✅ Start server
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));






import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import propertyRoutes from "./routes/propertyRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb://127.0.0.1:27017/spaceswala", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

app.use("/api/properties", propertyRoutes);

<<<<<<< HEAD
app.listen(5000, () => console.log("🚀 Server running on port 5000"));
=======
// Public Auth routes
app.use("/api/auth", authRoutes);
app.use("/api/sell-property", sellPropertyRoutes);
app.use("/api/payment", paymentRoutes);
// Protected routes
app.use("/api/broker", protect, brokerRoutes);
app.use("/api/properties", protect, propertyRoutes);
app.use("/api/leads", protect, leadRoutes);
app.use("/api/meetings", protect, meetingRoutes);
app.use("/api/customer", protect, customerRoutes); // Add this line
>>>>>>> 2caa1dc009953c6abbe4a38a0c0b173f1ea3fcee

const developerBookingRoutes = require("./routes/developerBookingRoutes");
app.use("/api/developer/bookings", developerBookingRoutes);
