// Central error handler: every next(err) in the controllers ends up here.
module.exports = (err, req, res, next) => {
  let status = err.statusCode || 500;
  let message = err.message || 'Server error';

  if (err.name === 'ValidationError') {
    status = 400;
    message = Object.values(err.errors).map((e) => e.message).join(', ');
  } else if (err.name === 'CastError') {
    status = 400;
    message = 'Invalid ID';
  } else if (err.code === 11000) {
    status = 400;
    message = 'This email is already registered';
  }

  if (status === 500) console.error(err);
  res.status(status).json({ message });
};
