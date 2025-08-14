// src/validators/authSchemas.js
import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(1, "name is required"),
  email: z.string().email("invalid email"),
  password: z.string().min(6, "password must be at least 6 chars"),
  // optional role, defaults to "user" in model
  role: z.enum(["admin", "user"]).optional()
});

export const loginSchema = z.object({
  email: z.string().email("invalid email"),
  password: z.string().min(1, "password is required")
});
