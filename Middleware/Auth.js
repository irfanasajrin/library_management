const jwt = require("jsonwebtoken");
const userModel = require("../models/usermodel");

const auth = async (req, res, next) => {
  try {
    // 1️⃣ Get token from cookies
    const token = req.cookies?.token;
    if (!token) {
      return res.status(401).json({ message: "No token found. Please login." });
    }

    // 2️⃣ Verify token
    let decoded;
    try {
      decoded = jwt.verify(token, "library1912"); // secret must match login
    } catch (err) {
      return res.status(401).json({ message: "Invalid or expired token." });
    }

    // 3️⃣ Get user from DB
    const userdata = await userModel.findById(decoded.userId);
    if (!userdata) {
      return res.status(404).json({ message: "User not found." });
    }

    // 4️⃣ Attach user info to request
    req.user = userdata._id;
    req.role = userdata.role;

    next();
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = auth;
