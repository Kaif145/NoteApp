const errorMiddleware = (err, req, res, next) => {
  console.error('Error:', err);

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).render('register', { error: messages.join(', ') });
  }

  // Mongoose duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0];
    return res.status(400).render('register', { error: `${field} already exists` });
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).redirect('/login');
  }

  // Generic error response
  res.status(err.status || 500).render('error', {
    error: err.message || 'Internal Server Error',
  });
};

module.exports = errorMiddleware;
