import express from 'express';
import {
  createOrder,
  getUserOrders,
  getOrderById,
  updateOrderStatus,
} from '../controllers/orderController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(protect); // All order routes require authentication

router.route('/')
  .post(createOrder)
  .get(getUserOrders);

router.route('/:idOrOrderId')
  .get(getOrderById);

router.route('/:idOrOrderId/status')
  .put(authorize('admin'), updateOrderStatus);

export default router;

