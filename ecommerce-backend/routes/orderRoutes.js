import { Router } from 'express';
import { cancelOrder, createOrder, getAllOrders, getMyOrders, getOrderById, updateOrderStatus } from '../controllers/orderController.js';
import { authorize, protect } from '../middleware/authMiddleware.js';

const router = Router();
router.post('/', protect, createOrder);
router.get('/my-orders', protect, getMyOrders);
router.get('/:id', protect, getOrderById);
router.patch('/:id/cancel', protect, cancelOrder);
router.get('/', protect, authorize('admin'), getAllOrders);
router.patch('/:id/status', protect, authorize('admin'), updateOrderStatus);
export default router;
