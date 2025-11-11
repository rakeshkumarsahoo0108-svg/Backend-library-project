const express = require('express');
const router = express.Router();

const { createAuthor, getAuthors ,getAuthorById } = require('../controllers/authorcontroller');
const { validateAuthor } = require('../middleware/validate');
const { protect } = require('../middleware/authmiddlewares');

router.post('/', protect, validateAuthor, createAuthor);
router.post('/:id', getAuthorById);
router.get('/', getAuthors);

module.exports = router;

