const express = require('express');
const router = express.Router();
const recoveryController = require('../controllers/recoveryController');
const { auth, authorize } = require('../middlewares/auth');

// All recovery action routes require authentication
router.use(auth);

// Only agent, manager, admin can create, update, delete
router.post('/', authorize('agent', 'manager', 'admin'), recoveryController.createAction);
router.put('/:id', authorize('agent', 'manager', 'admin'), recoveryController.updateAction);
router.delete('/:id', authorize('agent', 'manager', 'admin'), recoveryController.deleteAction);

// All authenticated users can read
router.get('/', recoveryController.getActions);
router.get('/:id', recoveryController.getAction);

module.exports = router;
