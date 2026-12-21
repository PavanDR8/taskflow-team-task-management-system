/**
 * utils/response.js
 * Every successful response has the same shape:  { success: true, message, data }
 */
const sendSuccess = (res, data = null, message = 'OK', statusCode = 200) =>
  res.status(statusCode).json({ success: true, message, data });

module.exports = { sendSuccess };
