const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const Book = require("./models/book.model");

const app = express();

// middleware
app.use(express.json());

/* =========================
   MongoDB Connection
========================= */
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

/* =========================
   Root Route
========================= */
app.get("/", (req, res) => {
  res.send("Library Management API is running 🚀");
});

/* =========================
   Add Book
========================= */
app.post("/books", async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json(book);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/* =========================
   Get All Books
========================= */
app.get("/books", async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* =========================
   Search Book by Title
========================= */
app.get("/books/search", async (req, res) => {
  try {
    const books = await Book.find({
      title: { $regex: req.query.title, $options: "i" }
    });

    res.json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* =========================
   Get Book by ID
========================= */
app.get("/books/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.json(book);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/* =========================
   Update Book
========================= */
app.put("/books/:id", async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(book);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/* =========================
   Delete Book
========================= */
app.delete("/books/:id", async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);

    res.json({ message: "Book deleted successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/* =========================
   Start Server
========================= */
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});