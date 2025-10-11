// const express = require("express");
// const dotenv = require("dotenv");
// const connectDB = require("./config/db");
// const cors = require("cors");
// const authRoutes = require("./routes/authRoutes"); // keep if you have auth
// const enquiryRoutes = require("./routes/enquiryRoutes");
// const { errorHandler } = require("./middleware/errorMiddleware");

// dotenv.config();
// connectDB();

// const app = express();

// // Middleware
// app.use(express.json());

// app.use(
//   cors({
//     origin: "http://localhost:5173",
//     methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
//     credentials: true,
//   })
// );

// // Routes
// app.use("/api", authRoutes); // optional
// app.use("/api/enquiries", enquiryRoutes);

// // Error middleware
// app.use(errorHandler);

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));



const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes"); // keep if you have auth
const enquiryRoutes = require("./routes/enquiryRoutes");
const { errorHandler } = require("./middleware/errorMiddleware");
const customerRoutes = require("./routes/customer/customerRoutes");
const { protect } = require("./middleware/authMiddleware");

// New imports for Broker Panel
const propertyRoutes = require("./routes/properties");
const leadRoutes = require("./routes/leads");
const meetingRoutes = require("./routes/meetings");
const { protect } = require("./middleware/authMiddleware");

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
    credentials: true,
  })
);

// Routes
app.use("/api", authRoutes); // optional
app.use("/api/enquiries", enquiryRoutes);
app.use("/api/customer", protect, customerRoutes);

// Broker Panel Routes (Protected)
app.use("/api/properties", protect, propertyRoutes);
app.use("/api/leads", protect, leadRoutes);
app.use("/api/meetings", protect, meetingRoutes);

// Error middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
