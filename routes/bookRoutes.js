const express = require('express');
const router = express.Router();

const {
  createBook,
  getBooks,
  searchBooksByAuthor,
  updateBook,
  deleteBook
} = require('../controllers/bookController');

const { validateBook } = require('../middleware/validate');
const { protect } = require('../middleware/authmiddlewares');

router.post('/create', protect, validateBook, createBook); 
router.get('/allbooks', getBooks);                                
router.get('/search', searchBooksByAuthor);              
router.post('/update/:id', protect, updateBook);         
router.post('/delete/:id', protect, deleteBook);         

module.exports = router;

