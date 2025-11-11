const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  genre: { type: String, default: '' },
  publishedYear: { type: Number },
  // ✅ Ref should match the model name in author.js
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'Author', required: true }
}, { timestamps: true });

module.exports = mongoose.model('Book', bookSchema);

