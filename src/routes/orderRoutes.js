import express from "express";
import Order from "../models/Order.js";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

const router = express.Router();

// Create an order
router.post("/", protect, async (req, res) => {
  const { items, totalAmount } = req.body;

  try {
    const order = new Order({
      user: req.user._id,
      items,
      totalAmount
    });

    const savedOrder = await order.save();
    res.status(201).json(savedOrder);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get logged-in user's orders
router.get("/my-orders", protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.get("/", protect, adminOnly, async (req, res) => {
    try {
      const orders = await Order.find().populate("user", "name email");
      res.json(orders);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  });


  router.put("/:id/status", protect, adminOnly, async (req, res) => {
    try {
      const order = await Order.findById(req.params.id);
      if (!order) return res.status(404).json({ message: "Order not found" });
  
      order.status = req.body.status || order.status;
      const updatedOrder = await order.save();
      res.json(updatedOrder);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  });
export default router;
