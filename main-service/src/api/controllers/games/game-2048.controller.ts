import * as game2048Service from '../../services/games/game-2048.service';
import { Request, Response } from 'express';

export const startGame = async (req: Request, res: Response) => {
	const game = await game2048Service.startGame(req.body);
	res.status(200).json(game);
};

export const makeMove = async (req: Request, res: Response) => {
	const game = await game2048Service.makeMove(req.body);
	res.status(200).json(game);
};

export const finishGame = async (req: Request, res: Response) => {
	const game = await game2048Service.finishGame(req.body);
	res.status(200).json(game);
};

export const getHistory = async (req: Request, res: Response) => {
	const game = await game2048Service.getHistory(req.body);
	res.status(200).json(game);
};
