/**
 * utils/taskHelpers.js
 * Overdue is NEVER stored in the database. It is calculated every time:
 *   overdue = due date is in the past AND status is not COMPLETED
 */
const isTaskOverdue = (task, now = new Date()) =>
  task.status !== 'COMPLETED' && new Date(task.dueDate) < now;

// Adds the computed `isOverdue` flag to a task before sending it to the client.
const serializeTask = (task) => ({ ...task, isOverdue: isTaskOverdue(task) });

// Prisma "include" used whenever a task is returned with people details.
const taskInclude = {
  assignee: { select: { id: true, fullName: true, email: true } },
  creator: { select: { id: true, fullName: true } },
};

module.exports = { isTaskOverdue, serializeTask, taskInclude };
