import { Router } from 'express';
import * as minesweeperController from '@/api/controllers/games/minesweeper.controller';
import { validateBodyDto } from '@/middleware/validate';
import {
	CreateMinesweeperGameDto,
	FinishMinesweeperGameDto,
	RevealCellDto
} from '@/api/dto/games/minesweeper.dto';

const router = Router();

// /games/minesweeper
router.post(
	'/start',
	validateBodyDto(CreateMinesweeperGameDto),
	minesweeperController.createGame
);
router.post(
	'/reveal',
	validateBodyDto(RevealCellDto),
	minesweeperController.revealCell
);
router.post(
	'/finish',
	validateBodyDto(FinishMinesweeperGameDto),
	minesweeperController.finishGame
);

export { router as minesweeperRoutes };
