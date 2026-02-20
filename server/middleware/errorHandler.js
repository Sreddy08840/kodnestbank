// Centralized error handler
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  // In production, you might want to log this to an external service
  // For now, log to console
  // eslint-disable-next-line no-console
  console.error(err);

  if (res.headersSent) {
    return;
  }

  const status = err.status || 500;
  const message = err.message || 'Internal server error';

  res.status(status).json({ message });
};

module.exports = errorHandler;

