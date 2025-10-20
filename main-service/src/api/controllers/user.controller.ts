import { Request, Response } from 'express';
import * as userService from '@/api/services/user.service';
import { GetUsersDto } from '../dto/user.dto';

export const getUsers = async (req: Request, res: Response) => {
	const query = req.query as GetUsersDto;

	const filters: {
		id?: number;
		phone?: string;
		chat_id?: string;
		username?: string;
		limit?: number;
	} = {};

	if (query.id !== undefined) filters.id = Number(query.id);
	if (query.phone !== undefined) filters.phone = query.phone;
	if (query.chat_id !== undefined) filters.chat_id = query.chat_id;
	if (query.username !== undefined) filters.username = query.username;
	if (query.limit !== undefined) filters.limit = Number(query.limit);

	const users = await userService.getUsers(filters);
	res.json(users);
};

export const createUser = async (req: Request, res: Response) => {
	const user = await userService.createUser(req.body);
	res.status(201).json(user);
};

export const referralRegistration = async (req: Request, res: Response) => {
	const user = await userService.referralRegistration(req.body);
	res.status(201).json(user);
};
