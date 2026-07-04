import { Router } from 'express';
import { submitCase, listCases, getCase, updateCase, deleteCase, getPublicCase } from '../controllers/caseController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

router.post('/', submitCase);
router.get('/public/:id', getPublicCase);
router.get('/', authenticate, listCases);
router.get('/:id', authenticate, getCase);
router.patch('/:id', authenticate, updateCase);
router.delete('/:id', authenticate, authorize('admin'), deleteCase);


export default router;
