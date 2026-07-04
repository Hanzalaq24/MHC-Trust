import { Router } from 'express';
import { getDashboard, listUsers, createUser, updateUser } from '../controllers/adminController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

router.use(authenticate);
router.use(authorize('admin', 'staff'));

router.get('/dashboard', getDashboard);
router.get('/users', authorize('admin'), listUsers);
router.post('/users', authorize('admin'), createUser);
router.patch('/users/:id', authorize('admin'), updateUser);

export default router;
