import { Request, Response } from 'express';
import * as gameService from '@/api/services/games/games.service';

export const getGames = async (req: Request, res: Response) => {
	try {
		const query = req.query;

		const filters: {
			limit?: number;
			name?: string;
			id?: number;
		} = {};

		if (query.limit !== undefined) filters.limit = Number(query.limit);
		if (query.name !== undefined) filters.name = query.name as string;
		if (query.id !== undefined) filters.id = Number(query.id);

		const games = await gameService.getGames(filters);
		res.json(games);
	} catch (error) {
		res.status(500).json({ message: 'Ошибка при получении игр', error });
	}
};

export const createGame = async (req: Request, res: Response) => {
	try {
		const game = await gameService.createGame(req.body);
		res.status(201).json(game);
	} catch (error) {
		res.status(400).json({ message: 'Ошибка при создании игры', error });
	}
};
