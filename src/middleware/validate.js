// src/middleware/validate.js
import { ZodError } from "zod";

export const validate = (schema) => (req, res, next) => {
  try {
    // You can validate body, params, query — for now body only
    req.body = schema.parse(req.body);
    next();
  } catch (err) {
    if (err instanceof ZodError) {
      return res.status(400).json({
        code: "VALIDATION_ERROR",
        message: "Invalid request body",
        details: err.issues.map(i => ({
          path: i.path.join("."),
          message: i.message
        }))
      });
    }
    next(err);
  }
};
