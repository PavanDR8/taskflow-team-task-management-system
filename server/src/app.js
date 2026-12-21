/**
 * app.js - builds the Express application (middleware + routes).
 * Kept separate from server.js so it can be tested without opening a port.
 */
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const { clientUrls, isProduction } = require('./config/env');
const routes = require('./routes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.set('trust proxy', 1); // Render sits behind a proxy; needed for correct client IPs
app.use(helmet());
app.use(
  cors({
    // Allow the configured frontend URLs (and tools like Postman that send no Origin header)
    origin: (origin, callback) => {
      if (!origin || clientUrls.includes(origin)) return callback(null, true);
      return callback(new Error(`CORS blocked origin: ${origin}`));
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);
app.use(morgan(isProduction ? 'combined' : 'dev'));
app.use(express.json({ limit: '10kb' }));

app.get('/', (req, res) => res.json({ success: true, message: 'TaskFlow API is running', data: { docs: '/api/health' } }));
app.use('/api', routes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
