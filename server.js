// server.js
const express = require("express");
const morgan = require("morgan");
const mongoose = require("mongoose");
const customerRoutes = require("./config/routes/customerRoute");

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ Correct MongoDB Atlas URI
// Make sure the username, password, and dbName are valid in Atlas
const MONGO_URI =
  "mongodb+srv://misalyuvi:Admin_1896@cluster0.1x9gv4k.mongodb.net/CRUDKetan?retryWrites=true&w=majority&appName=Cluster0";

// Database connection
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(MONGO_URI, {
      dbName: "mydatabase", // 👈 replace if your DB name is different in Atlas
      useNewUrlParser: true,
      useUnifiedTopology: true, 
    });
    console.log(
      `✅ MongoDB connected: ${conn.connection.host}/${conn.connection.name}`
    );
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  }
};

// Connect to MongoDB
connectDB();

// Middlewares
app.use(express.json());
app.use(morgan("dev"));

// Routes
app.use("/api/customers", customerRoutes);

// Root
app.get("/", (req, res) => res.send("Customer CRUD API is running"));

// 404 handler
app.use((req, res) => res.status(404).json({ message: "Route not found" }));

// Global error handler
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ message: "Internal server error" });
});

// Start server
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
