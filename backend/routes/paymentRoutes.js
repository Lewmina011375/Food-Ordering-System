import express from 'express';
import {
  getPaymentConfig,
  handlePaymentNotification,
  simulatePaymentSuccess,
  getAllPayments,
} from '../controllers/paymentController.js';
import { protect } from '../middleware/authMiddleware.js';
import { admin } from '../middleware/adminMiddleware.js';

const router = express.Router();

router.get('/config/:orderId', protect, getPaymentConfig);
router.post('/notify', handlePaymentNotification); // webhook endpoint (public, called by PayHere)
router.post('/simulate-success/:orderId', protect, simulatePaymentSuccess); // simulation endpoint
router.get('/', protect, admin, getAllPayments); // admin payments view

export default router;
