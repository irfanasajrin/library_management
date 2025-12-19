const mongoose = require("mongoose");

const BookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  price: { type: Number },
  available: { type: Boolean, default: true }
});

const bookModel = mongoose.model("book", BookSchema);
module.exports = bookModel;
