const express = require('express');
const router = express.Router();

const { createAuthor, getAuthors ,getAuthorById } = require('../controllers/authorController');
const { validateAuthor } = require('../middleware/validate');
const { protect, admin } = require('../middleware/authmiddlewares');

router.post('/', protect, admin , validateAuthor, createAuthor);
router.get('/:id', getAuthorById);
router.get('/', getAuthors);

module.exports = router;

