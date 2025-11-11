const mongoose = require('mongoose');
const Book = require('../models/book');
const Author = require('../models/author');

// ✅ Create Book
exports.createBook = async (req, res, next) => {
  try {
    const { author } = req.body;
    const authorExists = await Author.findById(author);
    if (!authorExists)
      return res.status(404).json({ error: 'Author not found' });

    const book = await Book.create(req.body);
    res.status(201).json({
      message: 'Book created successfully',
      book
    });
  } catch (err) {
    next(err);
  }
};

// ✅ Get All Books with Pagination
exports.getBooks = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.max(1, parseInt(req.query.limit) || 10);
    const skip = (page - 1) * limit;

    const [totalBooks, books] = await Promise.all([
      Book.countDocuments(),
      Book.find()
        .populate('author', 'name bio')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
    ]);

    res.status(200).json({
      totalBooks,
      totalPages: Math.ceil(totalBooks / limit),
      currentPage: page,
      books
    });
  } catch (err) {
    next(err);
  }
};

// ✅ Search Books by Author Name
exports.searchBooksByAuthor = async (req, res, next) => {
  try {
    const q = (req.query.author || req.query.name || '').trim();
    if (!q)
      return res.status(400).json({ error: 'Please provide author name' });

    const authors = await Author.find({
      name: new RegExp(q, 'i')
    }).select('_id name');

    if (!authors.length)
      return res.status(404).json({ error: 'No authors found' });

    const authorIds = authors.map(a => a._id);
    const books = await Book.find({ author: { $in: authorIds } })
      .populate('author', 'name bio');

    res.status(200).json({
      count: books.length,
      books
    });
  } catch (err) {
    next(err);
  }
};

// ✅ Update Book
exports.updateBook = async (req, res, next) => {
  try {
    if (req.body.author) {
      const a = await Author.findById(req.body.author);
      if (!a) return res.status(404).json({ error: 'Author not found' });
    }

    const book = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate('author', 'name bio');

    if (!book)
      return res.status(404).json({ error: 'Book not found' });

    res.status(200).json({
      message: 'Book updated successfully',
      book
    });
  } catch (err) {
    next(err);
  }
};

// ✅ Delete Book
exports.deleteBook = async (req, res, next) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book)
      return res.status(404).json({ error: 'Book not found' });

    res.status(200).json({ message: 'Book deleted successfully' });
  } catch (err) {
    next(err);
  }
};
