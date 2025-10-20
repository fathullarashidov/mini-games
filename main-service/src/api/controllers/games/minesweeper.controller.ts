import * as minesweeperService from '../../services/games/minesweeper.service';
import { Request, Response } from 'express';

export const createGame = async (req: Request, res: Response) => {
	const game = await minesweeperService.createGame(req.body);
	res.status(201).json(game);
};

export const revealCell = async (req: Request, res: Response) => {
	const game = await minesweeperService.revealCell(req.body);
	res.status(200).json(game);
};

export const finishGame = async (req: Request, res: Response) => {
	const game = await minesweeperService.finishGame(req.body);
	res.status(200).json(game);
};

export const getGameById = async (req: Request, res: Response) => {
	const game = await minesweeperService.getGameById(req.body);
	res.status(200).json(game);
};

export const getHistory = async (req: Request, res: Response) => {
	const game = await minesweeperService.getHistory(req.body);
	res.status(200).json(game);
};
