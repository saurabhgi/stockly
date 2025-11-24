import express from 'express';
import { productController } from '../controllers/productController.js';
import { authenticate } from '../middleware/auth.js';
import { tenantContext } from '../middleware/tenantContext.js';

const router = express.Router();

// All product routes require authentication and tenant context
router.use(authenticate);
router.use(tenantContext);

router.get('/', productController.getAll);
router.get('/:id', productController.getById);
router.post('/', productController.create);
router.put('/:id', productController.update);
router.delete('/:id', productController.delete);
router.post('/:id/upload-image', productController.uploadImage);

export default router;

