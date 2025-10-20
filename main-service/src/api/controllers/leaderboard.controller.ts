import { Request, Response } from 'express';
import * as leaderboardService from '@/api/services/leaderboard.service';

export const getLeaderboard = async (req: Request, res: Response) => {
	try {
		const user = await leaderboardService.getLeaderboard(
			Number(req.query.limit)
		);
		res.status(201).json(user);
	} catch (error) {
		res
			.status(400)
			.json({ message: 'Ошибка при получении таблицы лидеров', error });
	}
};

export const getLeaderBoardWiners = async (req: Request, res: Response) => {
	try {
		const user = await leaderboardService.getLeaderBoardWiners(
			Number(req.query.user_id)
		);
		res.status(201).json(user);
	} catch (error) {
		res.status(400).json({
			message: 'Ошибка при получении победителей таблицы лидеров',
			error
		});
	}
};
