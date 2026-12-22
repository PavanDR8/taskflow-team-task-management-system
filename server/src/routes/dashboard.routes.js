const router = require('express').Router();
const controller = require('../controllers/dashboard.controller');
const { authenticate } = require('../middleware/auth');

router.get('/stats', authenticate, controller.stats);

module.exports = router;
