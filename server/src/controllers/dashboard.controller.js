const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/response');
const dashboardService = require('../services/dashboard.service');

exports.stats = asyncHandler(async (req, res) => {
  const stats = await dashboardService.getStats(req.user);
  sendSuccess(res, stats, 'Dashboard statistics fetched');
});
