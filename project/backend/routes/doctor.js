import { Router } from 'express';
import { getMyCases, updateCaseStatus, getCaseHistory } from '../controllers/doctorController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

router.use(authenticate);
router.use(authorize('doctor'));

router.get('/cases', getMyCases);
router.patch('/cases/:id', updateCaseStatus);
router.get('/cases/:id/history', getCaseHistory);

export default router;
