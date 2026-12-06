import { Router } from 'express';
import { getRecommendations } from '../controllers/analyticsController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();
router.get('/recommendations', protect, getRecommendations);
export default router;
