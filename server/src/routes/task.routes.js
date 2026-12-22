const router = require('express').Router();
const controller = require('../controllers/task.controller');
const validate = require('../middleware/validate');
const { authenticate, authorize } = require('../middleware/auth');
const { idParam, taskBody, statusBody, listQuery } = require('../validators/task.validators');

router.use(authenticate);

router.get('/', validate({ query: listQuery }), controller.list);
router.get('/:id', validate({ params: idParam }), controller.getOne);
router.post('/', authorize('ADMIN'), validate({ body: taskBody }), controller.create);
router.put('/:id', authorize('ADMIN'), validate({ params: idParam, body: taskBody }), controller.update);
router.patch('/:id/status', validate({ params: idParam, body: statusBody }), controller.updateStatus);
router.delete('/:id', authorize('ADMIN'), validate({ params: idParam }), controller.remove);

module.exports = router;
