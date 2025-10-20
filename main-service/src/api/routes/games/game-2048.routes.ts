import { Router } from 'express';
import { validateBodyDto } from '@/middleware/validate';
import {
	FinishGameDto,
	MoveDto,
	StartNewGameDto
} from '@/api/dto/games/game-2048.dto';
import * as game2048Controller from '@/api/controllers/games/game-2048.controller';

const router = Router();

// /games/2048
router.post(
	'/start',
	validateBodyDto(StartNewGameDto),
	game2048Controller.startGame
);
router.post('/move', validateBodyDto(MoveDto), game2048Controller.makeMove);
router.post(
	'/finish',
	validateBodyDto(FinishGameDto),
	game2048Controller.finishGame
);

router.get('/history', game2048Controller.getHistory);

export { router as game2048Routes };
