import { CreateTaskDto } from '@/api/dto/tasks.dto';
import { TasksModel } from '@/models/tasks/tasks.model';

export const createTask = async (dto: CreateTaskDto) => {
	return await TasksModel.create(dto);
};

export const getAllTasks = async () => {
	return await TasksModel.findAll();
};
