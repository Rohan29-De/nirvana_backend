// server.js
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import Test from "./models/Test.js";

dotenv.config();  

const app = express();

// Middleware (so we can handle JSON body if needed later)
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;  

// Connect to MongoDB
mongoose
  .connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Root route
app.get("/", (req, res) => {
  res.send("NIRVANA API is running 🚀");
});

// Test route to insert data
app.get("/api/test", async (req, res) => {
  try {
    const testDoc = new Test({ message: "Hello from Nirvana 🌍" });
    await testDoc.save();
    res.json({ success: true, data: testDoc });
  } catch (err) {
    console.error("❌ Error in /api/test:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// Start server
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
