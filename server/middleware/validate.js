const { validationResult } = require('express-validator');

// Turns express-validator results into one clean 400 response.
module.exports = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();
  res.status(400).json({ message: errors.array().map((e) => e.msg).join(', ') });
};
