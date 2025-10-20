import { Router } from 'express';
import { validateBodyDto } from '@/middleware/validate';
import { CompleteTaskDto, CreateTaskDto } from '@/api/dto/tasks.dto';
import * as tasksController from '@/api/controllers/tasks.controller';
import * as userTasksController from '@/api/controllers/user-tasks.controller';

const router = Router();

router.post('/', validateBodyDto(CreateTaskDto), tasksController.createTask);
router.get('/', tasksController.getAllTasks);

router.post(
	'/user',
	validateBodyDto(CompleteTaskDto),
	userTasksController.completeTask
);
router.get('/user', userTasksController.getUserTasks);

export { router as taskRouter };
