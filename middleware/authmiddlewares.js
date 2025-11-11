const jwt = require('jsonwebtoken');
const User = require('../models/user');

/* ===========================================
   🔒 1. PROTECT Middleware (JWT verification)
=========================================== */
exports.protect = async (req, res, next) => {
  let token;

  // Get token from Authorization header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ error: 'Not authorized, token missing' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select('-password');
    if (!user) {
      return res.status(401).json({ error: 'Not authorized, user not found' });
    }

    req.user = user; // attach user info to request
    next();
  } catch (err) {
    res.status(401).json({ error: 'Not authorized, token invalid or expired' });
  }
};

/* ===========================================
   🧑‍💼 2. ADMIN Middleware
=========================================== */
exports.admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ error: 'Admin access required' });
  }
};

/* ===========================================
   ⚠️ 3. Global Error Handler
=========================================== */
exports.errorHandler = (err, req, res, next) => {
  console.error('🔥 Error:', err.stack || err.message);
  const status = err.statusCode || 500;
  res.status(status).json({
    success: false,
    error: err.message || 'Internal Server Error',
  });
};

