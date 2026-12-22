const router = require('express').Router();
const prisma = require('../config/prisma');

// Health check: confirms the API is running and the database is reachable.
router.get('/health', async (req, res) => {
    try {
        await prisma.$queryRaw`SELECT 1`;
        res.json({ success: true, message: 'API and database are healthy', data: { time: new Date().toISOString() } });
    } catch (err) {
        console.error('[health] database check failed:', err.message);
        res.status(503).json({ success: false, message: 'Database connection failed' });
    }
    });

// Day 2: authentication routes only. Task, user and dashboard routes come on Day 3.
router.use('/auth', require('./auth.routes'));
router.use('/users', require('./user.routes'));
router.use('/tasks', require('./task.routes'));
router.use('/dashboard', require('./dashboard.routes'));

module.exports = router;