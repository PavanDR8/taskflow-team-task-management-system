/**
 * utils/asyncHandler.js
 * Wraps async controllers so any thrown error goes to the central error handler
 * (no try/catch needed in every controller).
 */
module.exports = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
