/**
 * services/dashboard.service.js
 * Every number is calculated from real database records (nothing is hard-coded).
 *   ADMIN  -> statistics for the whole team + per-member statistics
 *   MEMBER -> statistics for their own tasks only
 */
const prisma = require('../config/prisma');
const { serializeTask, taskInclude } = require('../utils/taskHelpers');

const percent = (part, total) => (total === 0 ? 0 : Math.round((part / total) * 100));

const emptyCounts = () => ({ PENDING: 0, IN_PROGRESS: 0, COMPLETED: 0 });

const getStats = async (user) => {
  const isAdmin = user.role === 'ADMIN';
  const scope = isAdmin ? {} : { assignedTo: user.id };
  const overdueWhere = { ...scope, dueDate: { lt: new Date() }, status: { not: 'COMPLETED' } };

  const [byStatus, byPriority, overdue, recentTasks] = await Promise.all([
    prisma.task.groupBy({ by: ['status'], where: scope, _count: { _all: true } }),
    prisma.task.groupBy({ by: ['priority'], where: scope, _count: { _all: true } }),
    prisma.task.count({ where: overdueWhere }),
    prisma.task.findMany({ where: scope, include: taskInclude, orderBy: { createdAt: 'desc' }, take: 5 }),
  ]);

  const counts = emptyCounts();
  byStatus.forEach((row) => { counts[row.status] = row._count._all; });
  const total = counts.PENDING + counts.IN_PROGRESS + counts.COMPLETED;

  const priorityCounts = { LOW: 0, MEDIUM: 0, HIGH: 0 };
  byPriority.forEach((row) => { priorityCounts[row.priority] = row._count._all; });

  const stats = {
    scope: isAdmin ? 'team' : 'personal',
    totalTasks: total,
    pendingTasks: counts.PENDING,
    inProgressTasks: counts.IN_PROGRESS,
    completedTasks: counts.COMPLETED,
    overdueTasks: overdue,
    completionPercentage: percent(counts.COMPLETED, total),
    priorityBreakdown: priorityCounts,
    recentTasks: recentTasks.map(serializeTask),
    teamStats: [],
  };

  if (isAdmin) stats.teamStats = await getTeamStats();
  return stats;
};

// One row per team member with their own totals.
const getTeamStats = async () => {
  const [members, grouped, overdueGrouped] = await Promise.all([
    prisma.user.findMany({
      where: { role: 'MEMBER' },
      select: { id: true, fullName: true, email: true },
      orderBy: { fullName: 'asc' },
    }),
    prisma.task.groupBy({ by: ['assignedTo', 'status'], where: { assignedTo: { not: null } }, _count: { _all: true } }),
    prisma.task.groupBy({
      by: ['assignedTo'],
      where: { assignedTo: { not: null }, dueDate: { lt: new Date() }, status: { not: 'COMPLETED' } },
      _count: { _all: true },
    }),
  ]);

  return members.map((member) => {
    const counts = emptyCounts();
    grouped.filter((g) => g.assignedTo === member.id).forEach((g) => { counts[g.status] = g._count._all; });
    const total = counts.PENDING + counts.IN_PROGRESS + counts.COMPLETED;
    const overdueRow = overdueGrouped.find((g) => g.assignedTo === member.id);
    return {
      userId: member.id,
      fullName: member.fullName,
      email: member.email,
      total,
      pending: counts.PENDING,
      inProgress: counts.IN_PROGRESS,
      completed: counts.COMPLETED,
      overdue: overdueRow ? overdueRow._count._all : 0,
      completionPercentage: percent(counts.COMPLETED, total),
    };
  });
};

module.exports = { getStats };
