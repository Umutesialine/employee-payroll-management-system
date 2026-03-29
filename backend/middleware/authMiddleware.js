// middleware/authMiddleware.js
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Protect routes middleware
const protect = async (req, res, next) => {
  let token;

  // 1️⃣ Get token from header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1]; // "Bearer <token>"
      console.log("Token found:", token); // Debug: check token

      // 2️⃣ Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      console.log("Decoded JWT:", decoded); // Debug: check decoded payload

      // 3️⃣ Attach user to request (without password)
      req.user = await User.findById(decoded.id).select("-password");

      // ✅ Proceed to next middleware/route
      next();
    } catch (error) {
      console.error("JWT verification failed:", error.message);
      return res.status(401).json({ message: "Token is invalid ❌" });
    }
  }

  // 4️⃣ No token provided
  if (!token) {
    return res.status(401).json({ message: "Not authorized ❌" });
  }
};

module.exports = protect;