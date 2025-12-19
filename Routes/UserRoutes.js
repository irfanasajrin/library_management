const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const validator = require("validator");
const jwt = require("jsonwebtoken");

const User = require("../models/usermodel");
const auth = require("../Middleware/Auth");

// ================= SIGNUP =================
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!validator.isEmail(email)) return res.json("invalid email");
    if (!validator.isStrongPassword(password)) return res.json("password is not strong");

    const existing = await User.findOne({ email });
    if (existing) return res.json("email already exists");

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ name, email, password: hashedPassword, role });
    await newUser.save();

    res.json({ message: "User registered successfully", data: newUser });
  } catch (error) {
    res.json({ message: error.message });
  }
});

// ================= LOGIN =================
router.post("admin/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.json("user not found");

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.json("invalid credentials");

    const token = jwt.sign({ userId: user._id }, "library1912", { expiresIn: "1h" });
    res.cookie("token", token, { httpOnly: true });

    res.json({ message: `${user.name} login successfully`, token });
  } catch (error) {
    res.json({ message: error.message });
  }
});

// ================= GET ALL USERS =================
router.get("/get", auth, async (req, res) => {
  try {
    const users = await User.find();
    res.json({ message: "All users", data: users });
  } catch (error) {
    res.json({ message: error.message });
  }
});

// ================= GET USER BY ID =================
router.get("/user/:id", auth, async (req, res) => {
  try {
    const loggedUser = req.user;
    const { id } = req.params;
    if (loggedUser != id) return res.json("access denied");

    const user = await User.findById(id).populate("Assignedbook");
    if (!user) return res.json("user not found");

    res.json({ message: "User found", data: user });
  } catch (error) {
    res.json({ message: error.message });
  }
});

// ================= UPDATE USER =================
router.put("/replace/:id", async (req, res) => {
  try {
    const updated = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: "User updated", data: updated });
  } catch (error) {
    res.json({ message: error.message });
  }
});

// ================= DELETE USER =================
router.delete("/delete/:id", async (req, res) => {
  try {
    const deleted = await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted", data: deleted?.name });
  } catch (error) {
    res.json({ message: error.message });
  }
});

// ================= GET USER BOOKS =================
router.get("/userbook/:UID", async (req, res) => {
  try {
    const { UID } = req.params;
    const data = await User.findById(UID).populate("Assignedbook");
    res.json({ message: "User books", data });
  } catch (error) {
    res.json({ message: error.message });
  }
});

module.exports = router;
