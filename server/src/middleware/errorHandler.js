/**
 * middleware/errorHandler.js
 * The single place where every error becomes a JSON response.
 * In production, technical details (stack traces, SQL messages) are never sent to the client.
 */
const { isProduction } = require('../config/env');

const notFound = (req, res) => {
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });
};

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  let status = err.statusCode || 500;
  let message = err.message || 'Something went wrong';
  let errors = err.errors || null;

  // Invalid JSON body
  if (err.type === 'entity.parse.failed') {
    status = 400;
    message = 'Request body contains invalid JSON.';
  }
  // JWT problems that slip through
  else if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    status = 401;
    message = 'Invalid or expired token. Please log in again.';
  }
  // Prisma known errors (checked by code so we do not depend on class imports)
  else if (err.code === 'P2002') {
    status = 409;
    message = 'A record with this value already exists.';
  } else if (err.code === 'P2025') {
    status = 404;
    message = 'Record not found.';
  } else if (err.code === 'P2003') {
    status = 400;
    message = 'Related record does not exist.';
  }
  // Database is down / wrong DATABASE_URL
  else if (err.name === 'PrismaClientInitializationError' || err.code === 'P1001') {
    status = 503;
    message = 'Database is unavailable. Please try again shortly.';
  }

  if (status >= 500) {
    console.error(`[error] ${req.method} ${req.originalUrl}`, err);
    if (isProduction) message = status === 503 ? message : 'Internal server error.';
  }

  const body = { success: false, message };
  if (errors) body.errors = errors;
  if (!isProduction && status >= 500) body.stack = err.stack;

  res.status(status).json(body);
};

module.exports = { notFound, errorHandler };
