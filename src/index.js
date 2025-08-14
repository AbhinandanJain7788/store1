


import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import authRoutes from "./routes/authRoutes.js";
import { protect } from "./middleware/authMiddleware.js";
import orderRoutes from "./routes/orderRoutes.js";

// ...

dotenv.config();
const app = express();
app.use(express.json());
app.use("/api/orders", orderRoutes);

// MongoDB connection
mongoose.connect(process.env.DATABASE_URL)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

// Routes
app.use("/api/auth", authRoutes);

// Protected example route
app.get("/protected", protect, (req, res) => {
  res.json({ message: "Protected data", user: req.user });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
