const { z } = require('zod');

const idParam = z.object({
  id: z.coerce.number({ invalid_type_error: 'ID must be a number' }).int('ID must be a whole number').positive('ID must be positive'),
});

const priority = z.enum(['LOW', 'MEDIUM', 'HIGH'], {
  errorMap: () => ({ message: 'Priority must be LOW, MEDIUM or HIGH' }),
});

const status = z.enum(['PENDING', 'IN_PROGRESS', 'COMPLETED'], {
  errorMap: () => ({ message: 'Status must be PENDING, IN_PROGRESS or COMPLETED' }),
});

// ISO date-time string, e.g. 2026-12-31T23:59:59.000Z  ->  converted to a JS Date
const dueDate = z
  .string({ required_error: 'Due date is required' })
  .refine((v) => !Number.isNaN(Date.parse(v)), 'Due date is not a valid date')
  .transform((v) => new Date(v));

const taskBody = z.object({
  title: z
    .string({ required_error: 'Title is required' })
    .trim()
    .min(3, 'Title must be at least 3 characters')
    .max(150, 'Title must be at most 150 characters'),
  description: z.string().trim().max(2000, 'Description must be at most 2000 characters').default(''),
  assignedTo: z.coerce
    .number({ required_error: 'Please assign the task to a team member', invalid_type_error: 'Assigned member is invalid' })
    .int()
    .positive('Please assign the task to a team member'),
  dueDate,
  priority: priority.default('MEDIUM'),
});

const statusBody = z.object({ status });

const listQuery = z.object({
  status: status.optional(),
  priority: priority.optional(),
  assignedTo: z.coerce.number().int().positive().optional(),
  overdue: z.enum(['true', 'false']).optional(),
  search: z.string().trim().max(100).optional(),
});

module.exports = { idParam, taskBody, statusBody, listQuery };
