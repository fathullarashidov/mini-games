import { Request, Response } from 'express';
import * as userTasksService from '@/api/services/user-tasks.service';

export const completeTask = async (req: Request, res: Response) => {
	const result = await userTasksService.completeUserTask(req.body);
	res.json(result);
};

export const getUserTasks = async (req: Request, res: Response) => {
	const tasks = await userTasksService.getUserTasks(Number(req.query.user_id));

	res.json(tasks);
};
