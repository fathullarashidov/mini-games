import { Router } from 'express';
import { buyBoostHandler } from '@/api/controllers/boost.controller';

const router = Router();

// POST /api/boost/buy
router.post('/buy', buyBoostHandler);

export default router;
