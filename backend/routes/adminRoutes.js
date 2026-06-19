import express from 'express';
import { getDashboardStats, getCustomersList } from '../controllers/adminController.js';
import { protect } from '../middleware/authMiddleware.js';
import { admin } from '../middleware/adminMiddleware.js';

const router = express.Router();

router.get('/stats', protect, admin, getDashboardStats);
router.get('/customers', protect, admin, getCustomersList);

export default router;
