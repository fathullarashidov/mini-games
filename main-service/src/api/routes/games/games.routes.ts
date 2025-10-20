import { Router } from 'express';
import * as gamesController from '@/api/controllers/games/games.controller';

const router = Router();

// /games
router.get('/', gamesController.getGames);

export { router as gamesRouter };
