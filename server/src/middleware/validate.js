/**
 * middleware/validate.js
 * validate({ body, params, query }) runs Zod schemas and replaces the raw data with the
 * cleaned data. On failure it sends a 400 with a readable list of field errors.
 */
const ApiError = require('../utils/ApiError');

const validate = (schemas) => (req, res, next) => {
  const issues = [];

  ['params', 'query', 'body'].forEach((part) => {
    if (!schemas[part]) return;
    const result = schemas[part].safeParse(req[part]);
    if (result.success) {
      req.valid = { ...(req.valid || {}), [part]: result.data };
    } else {
      result.error.issues.forEach((issue) =>
        issues.push({ field: issue.path.join('.') || part, message: issue.message })
      );
    }
  });

  if (issues.length > 0) {
    return next(new ApiError(400, issues[0].message, issues));
  }
  return next();
};

module.exports = validate;
