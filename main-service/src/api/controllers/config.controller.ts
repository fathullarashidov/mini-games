import { Request, Response } from 'express';
import * as configService from '@/api/services/config.service';
import { GetConfigsDto } from '@/api/dto/config.dto';

export const getConfigs = async (req: Request, res: Response) => {
	const query = req.query as GetConfigsDto;

	const filters: {
		id?: number;
		name?: string | string[];
		limit?: number;
	} = {};

	if (query.id !== undefined) filters.id = Number(query.id);
	if (query.name !== undefined) filters.name = query.name;
	if (query.limit !== undefined) filters.limit = Number(query.limit);

	const configs = await configService.getConfigs(filters);
	res.json(configs);
};

export const createConfig = async (req: Request, res: Response) => {
	const config = await configService.createConfig(req.body);
	res.status(201).json(config);
};

export const updateConfigValue = async (req: Request, res: Response) => {
	const config = await configService.updateConfigValue(req.body);
	res.json(config);
};
