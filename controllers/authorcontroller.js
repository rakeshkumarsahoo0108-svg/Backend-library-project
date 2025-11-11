const mongoose = require('mongoose');
const Author = require('../models/author');

//  Create Author
exports.createAuthor = async (req, res) => {
  try {
    console.log('createAuthor called by:', req.user);
    const { name, bio } = req.body;

    const existing = await Author.findOne({ name });
    if (existing) return res.status(400).json({ error: 'Author already exists' });

    const author = await Author.create({ name, bio });
    res.status(201).json({ message: 'Author created', author });
  } catch (err) {
    console.error(' Error creating author:', err);
    res.status(500).json({ error: err.message });
  }
};


//  Get All Authors
exports.getAuthors = async (req, res) => {
  try {
    const authors = await Author.find();
    res.json(authors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

//  Get Author by ID
exports.getAuthorById = async (req, res) => {
  try {
    const author = await Author.findById(req.params.id);
    if (!author) return res.status(404).json({ error: 'Author not found' });
    res.json(author);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

