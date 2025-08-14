
// import jwt from "jsonwebtoken";
// import User from "../models/User.js";

// const protect = async (req, res, next) => {
//   let token;

//   if (
//     req.headers.authorization &&
//     req.headers.authorization.startsWith("Bearer")
//   ) {
//     try {
//       token = req.headers.authorization.split(" ")[1];
//       console.log("🔹 Received Token:", token);

//       // Verify token
//       const decoded = jwt.verify(token, process.env.JWT_SECRET);
//       console.log("✅ Decoded Token:", decoded);

//       // Attach user to request
//       req.user = await User.findById(decoded.id).select("-password");
//       next();
//     } catch (error) {
//       console.error("❌ JWT Error:", error.message);
//       res.status(401).json({ message: "Not authorized, token failed" });
//     }
//   }

//   if (!token) {
//     res.status(401).json({ message: "Not authorized, no token" });
//   }
// };

// export { protect };


import jwt from "jsonwebtoken";
import User from "../models/User.js";

const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];
      console.log("🔹 Received Token:", token);

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      console.log("✅ Decoded Token:", decoded);

      // Attach user to request
      req.user = await User.findById(decoded.id).select("-password");
      next();
    } catch (error) {
      console.error("❌ JWT Error:", error.message);
      res.status(401).json({ message: "Not authorized, token failed" });
    }
  }

  if (!token) {
    res.status(401).json({ message: "Not authorized, no token" });
  }
};

export {protect};
