const express = require('express');
const router = express.Router();

const {
  createBook,
  getBooks,
  searchBooksByAuthor,
  updateBook,
  deleteBook
} = require('../controllers/bookcontroller');

const { validateBook } = require('../middleware/validate');
const { protect } = require('../middleware/authmiddlewares');

router.post('/create', protect, validateBook, createBook); // Create book
router.get('/allbooks', getBooks);                                // Get all books
router.get('/search', searchBooksByAuthor);               // Search by author
router.post('/update/:id', protect, updateBook);          // Update book
router.post('/delete/:id', protect, deleteBook);          // Delete book

module.exports = router;

