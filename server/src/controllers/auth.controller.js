const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/response');
const authService = require('../services/auth.service');

exports.register = asyncHandler(async (req, res) => {
  const result = await authService.register(req.valid.body);
  sendSuccess(res, result, 'Registration successful', 201);
});

exports.login = asyncHandler(async (req, res) => {
  const result = await authService.login(req.valid.body);
  sendSuccess(res, result, 'Login successful');
});

// req.user is filled by the authenticate middleware
exports.me = asyncHandler(async (req, res) => {
  sendSuccess(res, { user: req.user }, 'Current user');
});
