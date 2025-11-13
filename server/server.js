import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import { protect } from "./middleware/authMiddleware.js";
import { metadata } from "./metadata.js";
import { generateOGMeta } from "./metaTagBuilder.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Load env variables
dotenv.config();

// Connect DB
connectDB();

const app = express();

// Resolve current directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const withDistPath = path.join(__dirname, "../client/dist")
const withoutDistPath = path.join(__dirname, "../client")
const clientBuildPath = fs.existsSync(withDistPath) ? withDistPath : withoutDistPath;
app.use(express.static(clientBuildPath));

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
import authRoutes from "./routes/authRoutes.js"
import propertyRoutes from "./routes/properties.js"
import leadRoutes from "./routes/leads.js"
import meetingRoutes from "./routes/meetings.js"
import brokerRoutes from "./routes/brokerRoutes.js"
import customerRoutes from "./routes/customer/customerRoutes.js"
import sellPropertyRoutes from "./routes/sellPropertyRoutes.js"
// import enquiryRoutes from "./routes/enquiryRoutes.js"
import paymentRoutes from "./routes/paymentRoutes.js"
import enquiryRoutes from "./routes/enquiryRoutes.js"
import newProjectRoutes from "./routes/newProjectRoutes.js"

// ✅ FIXED (removed wrong absolute path)
// const enquiryRoutes = require("./routes/enquiryRoutes.js");    UK

// ✅ These must exist in routes folder
import luxuryProperties from "./routes/luxuryProperties.js"
// import newProjectRoutes from "./routes/newProjectRoutes.js");   UK
//import luxuryProperties from "./routes/luxuryProperties.js"
//import newProjectRoutes from "./routes/newProjectRoutes.js"
import sellProperties from "./routes/sellProperties.js"

// Developer routes
// ✅ Developer routes
import developerRoutes from "./routes/developer/developerRoutes.js"
import teamRoutes from "./routes/developer/teamRoutes.js"
import projectRoutes from "./routes/developer/projectRoutes.js"
import developerLeadRoutes from "./routes/developer/developerLeadRoutes.js"
import developermeetingRoutes from "./routes/developer/developermeetingRoutes.js"
import developerPropertyRoutes from "./routes/developer/developerPropertyRoutes.js"
import developerBookingRoutes from "./routes/developer/developerBookingRoutes.js"
import developerPaymentRoutes from "./routes/developer/developerPaymentRoutes.js"
import developerNotificationRoutes from "./routes/developer/developerNotificationRoutes.js"

// Admin
import adminRoutes from "./routes/admin/adminRoutes.js"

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
app.use("/api/createproperty", sellProperties);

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
  console.log(`✅ Server running on port ${PORT}`);
});

app.get("/:page?", async (req, res, next) => {
    const page = req.params.page || "home";
    const metaData = metadata[page] || metadata.home;
    const meta = generateOGMeta(metaData);

    // Load your actual built index.html
    const fs = await import("fs");
    const indexPath = path.join(clientBuildPath, "index.html");
    let html = fs.readFileSync(indexPath, "utf-8");

    // Inject dynamic OG meta tags right before </head>
    html = html.replace("</head>", `${meta}\n</head>`);

    res.send(html);
});

// ✅ Fallback to React Router for all other paths
app.get("*", (req, res) => {
    res.sendFile(path.join(clientBuildPath, "index.html"));
});