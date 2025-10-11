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
const authRoutes = require("./routes/authRoutes");
const enquiryRoutes = require("./routes/enquiryRoutes");
const { errorHandler } = require("./middleware/errorMiddleware");
const customerRoutes = require("./routes/customer/customerRoutes");

// New imports for Broker Panel
const propertyRoutes = require("./routes/properties");
const leadRoutes = require("./routes/leads");
const meetingRoutes = require("./routes/meetings");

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
app.use("/api", authRoutes);
app.use("/api/enquiries", enquiryRoutes);

// Customer Routes (protection handled in route file)
app.use("/api/customer", customerRoutes);

// Broker Panel Routes (Protected) - keep protect if needed
app.use("/api/properties", propertyRoutes);
app.use("/api/leads", leadRoutes);
app.use("/api/meetings", meetingRoutes);

// Error middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
