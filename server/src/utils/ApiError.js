/**
 * utils/ApiError.js
 * An Error that carries an HTTP status code, so services can simply
 * `throw new ApiError(404, 'Task not found')` and the central handler replies correctly.
 */
class ApiError extends Error {
  constructor(statusCode, message, errors = null) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.errors = errors; // optional list of field errors
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = ApiError;
