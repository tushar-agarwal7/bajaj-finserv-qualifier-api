import { Router } from 'express';
import { bfhlController } from '../controllers/bfhlController';
import { healthController } from '../controllers/healthController';
import { validateRequest } from '../middleware/validateRequest';
import { bfhlSchema } from '../schemas/bfhlSchema';

const router = Router();

// POST /bfhl
router.post('/bfhl', validateRequest(bfhlSchema), bfhlController);

// GET /health
router.get('/health', healthController);

export default router;
