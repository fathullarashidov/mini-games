import { Request, Response } from 'express';
import { GetAdminsDto } from '@/api/dto/admins.dto';
import * as adminsService from '@/api/services/admins.service';

export const getAdmins = async (req: Request, res: Response) => {
	const query = req.query as GetAdminsDto;

	const filters: {
		id?: number;
		username?: string;
		limit?: number;
	} = {};

	if (query.id !== undefined) filters.id = Number(query.id);
	if (query.username !== undefined) filters.username = query.username;
	if (query.limit !== undefined) filters.limit = Number(query.limit);

	const admins = await adminsService.getAdmins(filters);
	res.json(admins);
};

export const createAdmin = async (req: Request, res: Response) => {
	const admin = await adminsService.createAdmin(req.body);
	res.status(201).json(admin);
};

export const updateAdmin = async (req: Request, res: Response) => {
	const admin = await adminsService.updateAdmin(req.body);
	res.status(200).json(admin);
};

export const deleteAdmin = async (req: Request, res: Response) => {
	const admin = await adminsService.deleteAdmin(req.body);
	res.status(200).json(admin);
};

export const loginAdmin = async (req: Request, res: Response) => {
	const admin = await adminsService.loginAdmin(req.body);
	res.status(200).json(admin);
};
