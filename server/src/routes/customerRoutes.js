import express from 'express';
import { customerController } from '../controllers/customerController.js';
import { authenticate } from '../middleware/auth.js';
import { tenantContext } from '../middleware/tenantContext.js';

const router = express.Router();

router.use(authenticate);
router.use(tenantContext);

router.get('/', customerController.getAll);
router.get('/:id', customerController.getById);
router.post('/', customerController.create);
router.put('/:id', customerController.update);
router.delete('/:id', customerController.delete);
router.get('/:id/orders', customerController.getCustomerOrders);

export default router;

