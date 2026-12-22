const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/response');
const userService = require('../services/user.service');

exports.list = asyncHandler(async (req, res) => {
  const users = await userService.listUsers(req.valid.query);
  sendSuccess(res, { users }, 'Users fetched');
});

exports.getOne = asyncHandler(async (req, res) => {
  const user = await userService.getUserById(req.user, req.valid.params.id);
  sendSuccess(res, { user }, 'User fetched');
});
