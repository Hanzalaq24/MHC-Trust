import { Router } from 'express';
import { listDoctors, createDoctor, updateDoctor, deleteDoctor } from '../controllers/doctorsController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

router.use(authenticate);

router.get('/', authorize('admin', 'staff'), listDoctors);
router.post('/', authorize('admin'), createDoctor);
router.patch('/:id', authorize('admin', 'staff'), updateDoctor);
router.delete('/:id', authorize('admin'), deleteDoctor);

export default router;
