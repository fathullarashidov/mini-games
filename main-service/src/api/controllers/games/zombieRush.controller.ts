import { Request, Response } from 'express';
import * as zombieRushService from '@/api/services/games/zombieRush.service';

export const startNewGame = async (req: Request, res: Response) => {
	const game = await zombieRushService.startNewGame(req.body);
	res.status(200).json(game);
};

export const killZombie = async (req: Request, res: Response) => {
	const game = await zombieRushService.killZombie(req.body);
	res.status(200).json(game);
};

export const getGameHistory = async (
	req: Request,
	res: Response
): Promise<any> => {
	const query = req.query;

	const filters: {
		user_id?: number;
		limit?: number;
	} = {};

	if (query.user_id !== undefined) filters.user_id = Number(query.user_id);
	if (query.limit !== undefined) filters.limit = Number(query.limit);

	const game = await zombieRushService.getGameHistory(filters);
	res.status(200).json(game);
};

export const endGame = async (req: Request, res: Response) => {
	const game = await zombieRushService.endGame(req.body);
	res.status(200).json(game);
};
