import { Request, Response } from 'express';
import * as walletLogService from '@/api/services/wallet.service';

export const getUserWalletHistory = async (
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

	const logs = await walletLogService.getUserWalletHistory(filters);
	return res.json(logs);
};

export const createWalletOperation = async (
	req: Request,
	res: Response
): Promise<any> => {
	const logs = await walletLogService.createWalletOperation(req.body);
	return res.json(logs);
};
