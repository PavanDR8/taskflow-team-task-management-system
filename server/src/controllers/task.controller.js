const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/response');
const taskService = require('../services/task.service');

exports.list = asyncHandler(async (req, res) => {
  const tasks = await taskService.listTasks(req.user, req.valid.query);
  sendSuccess(res, { tasks, count: tasks.length }, 'Tasks fetched');
});

exports.getOne = asyncHandler(async (req, res) => {
  const task = await taskService.getTask(req.user, req.valid.params.id);
  sendSuccess(res, { task }, 'Task fetched');
});

exports.create = asyncHandler(async (req, res) => {
  const task = await taskService.createTask(req.user, req.valid.body);
  sendSuccess(res, { task }, 'Task created', 201);
});

exports.update = asyncHandler(async (req, res) => {
  const task = await taskService.updateTask(req.valid.params.id, req.valid.body);
  sendSuccess(res, { task }, 'Task updated');
});

exports.updateStatus = asyncHandler(async (req, res) => {
  const task = await taskService.updateTaskStatus(req.user, req.valid.params.id, req.valid.body.status);
  sendSuccess(res, { task }, 'Task status updated');
});

exports.remove = asyncHandler(async (req, res) => {
  await taskService.deleteTask(req.valid.params.id);
  sendSuccess(res, null, 'Task deleted');
});
