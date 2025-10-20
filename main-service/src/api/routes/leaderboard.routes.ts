import { Router } from 'express';
import * as leaderboardController from '@/api/controllers/leaderboard.controller';

const router = Router();

router.get('/', leaderboardController.getLeaderboard);
router.get('/winners', leaderboardController.getLeaderBoardWiners);

export { router as leaderboardRouter };
