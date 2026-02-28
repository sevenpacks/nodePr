const express = require('express');
const router = express.Router();
const clientController = require('../controllers/clientController');
const { auth, authorize } = require('../middlewares/auth');

// All client routes require authentication
router.use(auth);

// Only manager and admin can create, update, delete
router.post('/', authorize('manager', 'admin'), clientController.createClient);
router.put('/:id', authorize('manager', 'admin'), clientController.updateClient);
router.delete('/:id', authorize('manager', 'admin'), clientController.deleteClient);

// All authenticated users can read
router.get('/', clientController.getClients);
router.get('/:id', clientController.getClient);

module.exports = router;
