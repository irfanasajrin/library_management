const express = require("express");
const router = express.Router();
const auth = require("../Middleware/Auth");

const userModel = require("../models/usermodel");   // ✅ FIX
const bookModel = require("../models/bookModel");   // ✅ FIX

// ================= ASSIGN BOOK =================


router.patch("/assignbook/:UID", auth, async (req, res) => {
  try {
    if (req.role !== "admin") {
      return res.json("access denied");
    }

    const { UID } = req.params;
    const { bookId } = req.body;

    const updatedUser = await userModel.findByIdAndUpdate(
      UID,
      { $push: { Assignedbook: bookId } },
      { new: true }
    );

    if (!updatedUser) {
      return res.json("user not found");
    }

    res.json({
      message: "book assigned successfully",
      Assignedbook: updatedUser.Assignedbook   // 👈 THIS SHOWS THE ID
    });

  } catch (error) {
    res.json({ message: error.message });
  }
});


module.exports = router;
