// src/validators/productSchemas.js
import { z } from "zod";

export const createProductSchema = z.object({
  name: z.string().min(1, "name is required"),
  price: z.number().int().nonnegative("price must be >= 0"),
  stock: z.number().int().nonnegative("stock must be >= 0")
});
