const express = require('express');
const router = express.Router();
const invoiceController = require('../controllers/invoiceController');
const { auth, authorize } = require('../middlewares/auth');

// All invoice routes require authentication
router.use(auth);

// Only manager and admin can create, update, delete
router.post('/', authorize('manager', 'admin'), invoiceController.createInvoice);
router.put('/:id', authorize('manager', 'admin'), invoiceController.updateInvoice);
router.delete('/:id', authorize('manager', 'admin'), invoiceController.deleteInvoice);

// All authenticated users can read
router.get('/', invoiceController.getInvoices);
router.get('/:id', invoiceController.getInvoice);

module.exports = router;
