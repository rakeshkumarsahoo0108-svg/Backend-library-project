const Joi = require('joi');

/* ===========================================
   🧑‍💻 1. Register Validation
=========================================== */
exports.validateRegister = (req, res, next) => {
  const schema = Joi.object({
    name: Joi.string().min(2).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
  });

  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  next();
};

/* ===========================================
   🔐 2. Login Validation
=========================================== */
exports.validateLogin = (req, res, next) => {
  const schema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  });

  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  next();
};

/* ===========================================
   🧑‍🎓 3. Author Validation
=========================================== */
exports.validateAuthor = (req, res, next) => {
  const schema = Joi.object({
    name: Joi.string().min(2).required(),
    bio: Joi.string().allow('', null),
  });

  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  next();
};

/* ===========================================
   📚 4. Book Validation
=========================================== */
exports.validateBook = (req, res, next) => {
  const schema = Joi.object({
    title: Joi.string().min(1).required(),
    genre: Joi.string().allow('', null),
    publishedYear: Joi.number().integer().optional(),
    author: Joi.string().required(),
  });

  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  next();
};
