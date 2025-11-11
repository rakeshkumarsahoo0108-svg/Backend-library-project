const mongoose = require('mongoose');
const Author = require('../models/author');

// ✅ Create new author
exports.createAuthor = async (req, res, next) => {
  try {
    const { name, bio } = req.body;
    const exists = await Author.findOne({ name });
    if (exists) return res.status(400).json({ error: 'Author already exists' });

    const author = await Author.create({ name, bio });
    res.status(201).json({
      message: 'Author created successfully',
      author
    });
  } catch (err) {
    next(err);
  }
};

// ✅ Get single author by ID
exports.getAuthorById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: 'Invalid author ID format' });
    }
    const author = await Author.findById(id);

    if (!author) {
      return res.status(404).json({ error: 'Author not found' });
    }
    res.status(200).json({
      message: 'Author fetched successfully',
      author,
    });
  } catch (err) {
    next(err);
  }
};


// ✅ Get all authors
exports.getAuthors = async (req, res, next) => {
  try {
    const authors = await Author.find().sort({ name: 1 });
    res.status(200).json(authors);
  } catch (err) {
    next(err);
  }
};

