import express from 'express';
import { salesController } from '../controllers/salesController.js';
import { authenticate } from '../middleware/auth.js';
import { tenantContext } from '../middleware/tenantContext.js';

const router = express.Router();

router.use(authenticate);
router.use(tenantContext);

// Order management
router.get('/orders', salesController.getOrders);
router.get('/orders/:id', salesController.getOrderById);
router.post('/orders', salesController.createOrder);
router.put('/orders/:id', salesController.updateOrder);
router.delete('/orders/:id', salesController.deleteOrder);

// Invoice management
router.get('/invoices', salesController.getInvoices);
router.get('/invoices/:id', salesController.getInvoiceById);
router.post('/invoices/:id/send', salesController.sendInvoice);

export default router;

