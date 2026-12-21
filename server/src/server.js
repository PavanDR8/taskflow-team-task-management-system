/**
 * server.js - starts the HTTP server after checking the database connection.
 */
const { port, nodeEnv } = require('./config/env');
const prisma = require('./config/prisma');
const app = require('./app');

const start = async () => {
  try {
    await prisma.$connect();
    console.log('[db] Connected to PostgreSQL');
  } catch (err) {
    console.error('[db] Could not connect to the database. Check DATABASE_URL.');
    console.error(err.message);
    process.exit(1);
  }

  const server = app.listen(port, () => {
    console.log(`[server] TaskFlow API running on port ${port} (${nodeEnv})`);
  });

  // Close connections cleanly when Render restarts the service.
  const shutdown = (signal) => {
    console.log(`[server] ${signal} received, shutting down...`);
    server.close(async () => {
      await prisma.$disconnect();
      process.exit(0);
    });
  };
  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
};

process.on('unhandledRejection', (reason) => console.error('[unhandledRejection]', reason));

start();
