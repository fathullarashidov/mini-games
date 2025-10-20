import { Request, Response } from 'express';
import * as balanceLogService from '@/api/services/balance.service';

export const getUserBalanceHistory = async (
	req: Request,
	res: Response
): Promise<any> => {
	const userId = Number(req.query.id);
	const limit = req.query.limit ? Number(req.query.limit) : undefined;

	if (isNaN(userId)) {
		return res.status(400).json({ message: 'Invalid user ID' });
	}

	const logs = await balanceLogService.getUserBalanceHistory(userId, limit);
	return res.json(logs);
};

export const createBalanceOperation = async (
	req: Request,
	res: Response
): Promise<any> => {
	const balance = await balanceLogService.createBalanceOperation(req.body);
	res.json(balance);
};
