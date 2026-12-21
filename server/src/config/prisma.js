/**
 * config/prisma.js
 * One shared Prisma Client for the whole app (creating many clients wastes DB connections).
 */
const { PrismaClient } = require('@prisma/client');
const { isProduction } = require('./env');

const prisma = new PrismaClient({
  log: isProduction ? ['error'] : ['warn', 'error'],
});

module.exports = prisma;
