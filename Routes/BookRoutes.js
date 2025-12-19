const express = require("express");
const router = express.Router();
const Book = require("../models/bookModel");

// ADD BOOK
router.post("/add", async (req, res) => {
  const book = new Book(req.body);
  await book.save();
  res.json(book);
});

// GET ALL BOOKS
router.get("/get", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

module.exports = router;
