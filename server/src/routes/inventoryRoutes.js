import express from 'express';
import { inventoryController } from '../controllers/inventoryController.js';
import { authenticate } from '../middleware/auth.js';
import { tenantContext } from '../middleware/tenantContext.js';

const router = express.Router();

router.use(authenticate);
router.use(tenantContext);

// Inventory operations
router.get('/stock-levels', inventoryController.getStockLevels);
router.post('/check-in', inventoryController.checkIn);
router.post('/check-out', inventoryController.checkOut);
router.get('/movements', inventoryController.getMovements);
router.get('/low-stock', inventoryController.getLowStock);
router.get('/warehouses', inventoryController.getWarehouses);

export default router;

