const router = require('express').Router();
const controller = require('../controllers/user.controller');
const validate = require('../middleware/validate');
const { authenticate, authorize } = require('../middleware/auth');
const { idParam } = require('../validators/task.validators');
const { listUsersQuery } = require('../validators/user.validators');

router.use(authenticate);

router.get('/', authorize('ADMIN'), validate({ query: listUsersQuery }), controller.list);
router.get('/:id', validate({ params: idParam }), controller.getOne); // service checks admin-or-self

module.exports = router;
