/** services/user.service.js - read-only user queries (passwords are never selected). */
const prisma = require('../config/prisma');
const ApiError = require('../utils/ApiError');

const userSelect = {
  id: true,
  fullName: true,
  email: true,
  role: true,
  createdAt: true,
  _count: { select: { assignedTasks: true } },
};

const flatten = ({ _count, ...user }) => ({ ...user, taskCount: _count.assignedTasks });

const listUsers = async ({ role } = {}) => {
  const users = await prisma.user.findMany({
    where: role ? { role } : {},
    select: userSelect,
    orderBy: { fullName: 'asc' },
  });
  return users.map(flatten);
};

const getUserById = async (requester, id) => {
  // Members may only view their own profile.
  if (requester.role !== 'ADMIN' && requester.id !== id) {
    throw new ApiError(403, 'You can only view your own profile.');
  }
  const user = await prisma.user.findUnique({ where: { id }, select: userSelect });
  if (!user) throw new ApiError(404, 'User not found.');
  return flatten(user);
};

module.exports = { listUsers, getUserById };
