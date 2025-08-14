// src/validators/orderSchemas.js
import { z } from "zod";

export const createOrderSchema = z.object({
  items: z.array(z.object({
    productId: z.string().min(1, "productId is required"),
    quantity: z.number().int().positive("quantity must be > 0")
  })).min(1, "at least one item is required"),
  paymentMethod: z.enum(["COD", "CARD", "UPI"]).optional()
});

export const changePaymentMethodSchema = z.object({
  paymentMethod: z.enum(["COD", "CARD", "UPI"], {
    required_error: "paymentMethod is required"
  })
});
