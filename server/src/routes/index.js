import express from 'express';
import authRoutes from './authRoutes.js';
import productRoutes from './productRoutes.js';
import inventoryRoutes from './inventoryRoutes.js';
import salesRoutes from './salesRoutes.js';
import customerRoutes from './customerRoutes.js';

const router = express.Router();

// API version 1
router.use('/v1/auth', authRoutes);
router.use('/v1/products', productRoutes);
router.use('/v1/inventory', inventoryRoutes);
router.use('/v1/sales', salesRoutes);
router.use('/v1/customers', customerRoutes);

export default router;

