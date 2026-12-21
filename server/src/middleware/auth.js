/**
 * middleware/auth.js
 *  - authenticate: checks the JWT in "Authorization: Bearer <token>" and attaches req.user
 *  - authorize(...roles): allows only certain roles (role-based access control)
 */
const prisma = require('../config/prisma');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { verifyToken } = require('../utils/jwt');

const authenticate = asyncHandler(async (req, res, next) => {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');

  if (scheme !== 'Bearer' || !token) {
    throw new ApiError(401, 'Authentication required. Please log in.');
  }

  let payload;
  try {
    payload = verifyToken(token);
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      throw new ApiError(401, 'Your session has expired. Please log in again.');
    }
    throw new ApiError(401, 'Invalid token. Please log in again.');
  }

  // Load the user from the DB so deleted users / changed roles are respected.
  const user = await prisma.user.findUnique({
    where: { id: Number(payload.sub) },
    select: { id: true, fullName: true, email: true, role: true, createdAt: true },
  });
  if (!user) throw new ApiError(401, 'Account no longer exists. Please log in again.');

  req.user = user;
  next();
});

const authorize = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return next(new ApiError(403, 'You do not have permission to perform this action.'));
  }
  return next();
};

module.exports = { authenticate, authorize };
