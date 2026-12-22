const { z } = require('zod');

const listUsersQuery = z.object({
  role: z.enum(['ADMIN', 'MEMBER']).optional(),
});

module.exports = { listUsersQuery };
