
/**
 * server.js - starts the HTTP server after checking the database.
 */
const { port, nodeEnv } = require('./config/env');
const prisma = require('./config/prisma');
const app = require('./app');

const start = async () => {
  console.log('[startup] Starting TaskFlow API...');
  console.log(`[startup] Environment: ${nodeEnv}`);
  console.log(`[startup] Port: ${port}`);

  try {
    console.log('[startup] Connecting to PostgreSQL...');
    await prisma.$connect();
    console.log('[db] Connected to PostgreSQL');
  } catch (err) {
    console.error('[db] Could not connect to PostgreSQL:', err.message);
    process.exit(1);
  }

  const server = app.listen(port, '0.0.0.0', () => {
    console.log(`[server] TaskFlow API running on port ${port}`);
  });

  server.on('error', (err) => {
    console.error('[server] Listen error:', err.message);
  });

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

process.on('unhandledRejection', (reason) => {
  console.error('[unhandledRejection]', reason);
});

start();
