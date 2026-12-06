import { Router } from 'express';
import { deleteMyProfile, deleteUserById, getAllUsers, getMyProfile, getUserById, updateMyProfile, updateUserById } from '../controllers/userProfile.js';
import { authorize, protect } from '../middleware/authMiddleware.js';

const router = Router();
router.use(protect);
router.get('/', authorize('admin'), getAllUsers);
router.route('/me').get(getMyProfile).put(updateMyProfile).delete(deleteMyProfile);
router.route('/:id').get(authorize('admin'), getUserById).put(authorize('admin'), updateUserById).delete(authorize('admin'), deleteUserById);
export default router;
