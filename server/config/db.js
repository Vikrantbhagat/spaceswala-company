const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    // Check if MONGODB_URI is defined
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is not defined in environment variables");
    }

    console.log("Attempting to connect to MongoDB...");
    console.log(
      "Connection string:",
      process.env.MONGODB_URI.replace(
        /mongodb:\/\/([^:]+):([^@]+)@/,
        "mongodb://***:***@"
      )
    ); // Hide password in logs

    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`📊 Database Name: ${conn.connection.name}`);
    console.log(
      `🎯 Connection State: ${
        conn.connection.readyState === 1 ? "Connected" : "Disconnected"
      }`
    );
  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error.message);

    // More specific error messages
    if (error.name === "MongoNetworkError") {
      console.error("💡 Troubleshooting tips:");
      console.error("1. Make sure MongoDB is running on your system");
      console.error("2. Check if mongod service is started");
      console.error("3. Verify the connection string in .env file");
    }

    process.exit(1);
  }
};

// MongoDB connection events
mongoose.connection.on("disconnected", () => {
  console.log("⚠️  MongoDB disconnected");
});

mongoose.connection.on("error", (err) => {
  console.error("❌ MongoDB connection error:", err);
});

module.exports = connectDB;

