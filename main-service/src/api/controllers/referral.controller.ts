import { Request, Response } from 'express';
import * as referralService from '@/api/services/referral.service';

export const getReferralLogs = async (req: Request, res: Response) => {
	const query = req.query;

	const filters: {
		inviter_id?: number;
		invited_id?: number;
		bonus_given?: boolean;
		limit?: number;
	} = {};

	if (query.inviter_id !== undefined)
		filters.inviter_id = Number(query.inviter_id);
	if (query.invited_id !== undefined)
		filters.invited_id = Number(query.invited_id);
	if (query.bonus_given !== undefined)
		filters.bonus_given = query.bonus_given === 'true';
	if (query.limit !== undefined) filters.limit = Number(query.limit);

	const logs = await referralService.getReferralLogs(filters);
	res.status(200).json(logs);
};

export const getMarketingReferral = async (req: Request, res: Response) => {
	const query = req.query;

	const filters: {
		id?: number;
		name?: string;
		startingDate?: Date;
		endingDate?: Date;
		limit?: number;
	} = {};

	if (query.id !== undefined) filters.id = Number(query.id);
	if (query.name !== undefined) filters.name = String(query.name);
	if (query.startingDate !== undefined)
		filters.startingDate = new Date(query.startingDate as string);
	if (query.endingDate !== undefined)
		filters.endingDate = new Date(query.endingDate as string);
	if (query.limit !== undefined) filters.limit = Number(query.limit);

	const marketing = await referralService.getMarketingReferral(filters);
	res.status(200).json(marketing);
};

export const createMarketingReferral = async (req: Request, res: Response) => {
	const marketing = await referralService.createMarketingReferral(req.body);
	res.status(201).json(marketing);
};

export const updateMarketingReferral = async (req: Request, res: Response) => {
	const marketing = await referralService.updateMarketingReferral(req.body);
	res.status(200).json(marketing);
};

export const deleteMarketingReferral = async (req: Request, res: Response) => {
	const query = req.query;

	const filters: {
		id?: number;
		name?: string;
	} = {};

	filters.id = query.id ? Number(query.id) : undefined;
	filters.name = typeof query.name === 'string' ? query.name : undefined;

	await referralService.deleteMarketingReferral(filters);
	res.status(204).send();
};
