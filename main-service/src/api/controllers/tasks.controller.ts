import { Request, Response } from 'express';
import * as tasksService from '@/api/services/tasks.service';

export const createTask = async (req: Request, res: Response) => {
	const task = await tasksService.createTask(req.body);
	res.status(201).json(task);
};

export const getAllTasks = async (_req: Request, res: Response) => {
	const tasks = await tasksService.getAllTasks();
	res.status(200).json(tasks);
};
