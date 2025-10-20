import * as zombieRushController from '@/api/controllers/games/zombieRush.controller';
import { Router } from 'express';
import {
	EndGameDto,
	KillZombieDto,
	StartNewGameDto
} from '@/api/dto/games/zombieRush.dto';
import { validateBodyDto } from '@/middleware/validate';

const router = Router();

// /games/zombie-rush
router.post(
	'/start',
	validateBodyDto(StartNewGameDto),
	zombieRushController.startNewGame
);
router.post(
	'/kill',
	validateBodyDto(KillZombieDto),
	zombieRushController.killZombie
);
router.post('/end', validateBodyDto(EndGameDto), zombieRushController.endGame);
router.get('/history', zombieRushController.getGameHistory);

export { router as zombieRushRouter };
