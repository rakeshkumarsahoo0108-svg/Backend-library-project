const express = require('express');
const app = express();
const dotenv = require('dotenv');

const connectDB = require('./config/db');

const userRoutes = require('./routes/userRoutes');
const authorRoutes = require('./routes/authorRoutes');
const bookRoutes = require('./routes/bookRoutes');
const { errorHandler } = require('./middleware/authmiddlewares'); // ✅ still works fine

dotenv.config();
connectDB();

app.use(express.json());

// Routes
app.use('/api/users', userRoutes);
app.use('/api/authors', authorRoutes);
app.use('/api/books', bookRoutes);

// Error Handler (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
