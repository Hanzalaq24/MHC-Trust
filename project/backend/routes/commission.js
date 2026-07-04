import { Router } from 'express';
import { getCommissions, markReceived } from '../controllers/commissionController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

router.use(authenticate);
router.use(authorize('admin', 'staff'));

router.get('/', getCommissions);
router.patch('/:id/received', markReceived);

export default router;
