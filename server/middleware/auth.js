const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Protects routes: reads "Authorization: Bearer <token>", verifies it,
// and puts the user's id on req.userId.
module.exports = async (req, res, next) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Not authorized: token missing' });
  }

  try {
    const decoded = jwt.verify(header.split(' ')[1], process.env.JWT_SECRET);
    const exists = await User.exists({ _id: decoded.id });
    if (!exists) return res.status(401).json({ message: 'Not authorized: user not found' });
    req.userId = decoded.id;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Not authorized: token invalid or expired' });
  }
};
