/**
 * services/task.service.js - all task rules in one place.
 *
 * Access rules:
 *   ADMIN  -> can see, create, edit, delete and change status of every task
 *   MEMBER -> can see and change status of ONLY the tasks assigned to them
 */
const prisma = require('../config/prisma');
const ApiError = require('../utils/ApiError');
const { serializeTask, taskInclude } = require('../utils/taskHelpers');

const isAdmin = (user) => user.role === 'ADMIN';

// Loads a task or throws 404.
const findTaskOrFail = async (id) => {
  const task = await prisma.task.findUnique({ where: { id }, include: taskInclude });
  if (!task) throw new ApiError(404, 'Task not found.');
  return task;
};

// Members may only touch their own tasks.
const assertCanAccess = (user, task) => {
  if (!isAdmin(user) && task.assignedTo !== user.id) {
    throw new ApiError(403, 'You do not have access to this task.');
  }
};

// Tasks can only be assigned to existing team members.
const assertValidAssignee = async (userId) => {
  const assignee = await prisma.user.findUnique({ where: { id: userId }, select: { id: true, role: true } });
  if (!assignee) throw new ApiError(400, 'The selected team member does not exist.');
  if (assignee.role !== 'MEMBER') throw new ApiError(400, 'Tasks can only be assigned to team members.');
};

const listTasks = async (user, filters = {}) => {
  const where = { AND: [] };

  if (isAdmin(user)) {
    if (filters.assignedTo) where.AND.push({ assignedTo: filters.assignedTo });
  } else {
    where.AND.push({ assignedTo: user.id }); // members: own tasks only
  }

  if (filters.status) where.AND.push({ status: filters.status });
  if (filters.priority) where.AND.push({ priority: filters.priority });

  if (filters.overdue === 'true') {
    where.AND.push({ dueDate: { lt: new Date() }, status: { not: 'COMPLETED' } });
  }
  if (filters.search) {
    where.AND.push({
      OR: [
        { title: { contains: filters.search, mode: 'insensitive' } },
        { description: { contains: filters.search, mode: 'insensitive' } },
      ],
    });
  }

  const tasks = await prisma.task.findMany({
    where,
    include: taskInclude,
    orderBy: [{ dueDate: 'asc' }, { id: 'desc' }],
  });
  return tasks.map(serializeTask);
};

const getTask = async (user, id) => {
  const task = await findTaskOrFail(id);
  assertCanAccess(user, task);
  return serializeTask(task);
};

const createTask = async (user, data) => {
  await assertValidAssignee(data.assignedTo);
  const task = await prisma.task.create({
    data: { ...data, createdBy: user.id, status: 'PENDING' },
    include: taskInclude,
  });
  return serializeTask(task);
};

const updateTask = async (id, data) => {
  await findTaskOrFail(id);
  await assertValidAssignee(data.assignedTo);
  const task = await prisma.task.update({ where: { id }, data, include: taskInclude });
  return serializeTask(task);
};

const updateTaskStatus = async (user, id, status) => {
  const task = await findTaskOrFail(id);
  assertCanAccess(user, task);
  const updated = await prisma.task.update({ where: { id }, data: { status }, include: taskInclude });
  return serializeTask(updated);
};

const deleteTask = async (id) => {
  await findTaskOrFail(id);
  await prisma.task.delete({ where: { id } });
};

module.exports = { listTasks, getTask, createTask, updateTask, updateTaskStatus, deleteTask };
