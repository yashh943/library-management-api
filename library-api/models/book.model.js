const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },

  isbn: {
    type: String,
    required: true,
    unique: true
  },

  author: {
    type: String,
    required: true
  },

  genre: {
    type: String,
    required: true
  },

  publisher: {
    type: String,
    required: true
  },

  totalCopies: {
    type: Number,
    required: true,
    min: 1
  },

  availableCopies: {
    type: Number,
    min: 0
  },

  status: {
    type: String,
    default: "Available"
  }

}, { timestamps: true });

module.exports = mongoose.model("Book", bookSchema);