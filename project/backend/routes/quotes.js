import { Router } from 'express';
import { submitQuote, getCaseQuotes, assignFromQuote } from '../controllers/quoteController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

router.post('/', authenticate, authorize('doctor'), submitQuote);
router.get('/case/:caseId', authenticate, getCaseQuotes);
router.post('/assign/:quoteId', authenticate, authorize('admin'), assignFromQuote);

export default router;
