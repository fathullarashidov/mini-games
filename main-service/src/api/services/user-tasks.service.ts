import { TasksModel } from '@/models/tasks/tasks.model';
import { UserTasksModel } from '@/models/tasks/user_tasks.model';
import { getUsers } from '@/api/services/user.service';
import { CompleteTaskDto } from '@/api/dto/tasks.dto';
import { checkSubscription } from '@/common/checkSubscription';
import { createError } from '@/utils/createError';
import { UserModel } from '@/models/user.model';
import { createBalanceOperation } from '@/api/services/balance.service';

export const completeUserTask = async (dto: CompleteTaskDto) => {
	const { task_id, user_id } = dto;
	const user: UserModel = await getUsers({ id: user_id });
	if (!user) throw createError('Пользователь не найден', 404, 'USER_NOT_FOUND');

	const task = await TasksModel.findByPk(task_id);
	if (!task) throw createError('Задание не найдено', 404);

	const existingUserTask = await UserTasksModel.findOne({
		where: { task_id, user_id }
	});
	if (existingUserTask) throw createError('Задание уже выполнено', 400);

	const check = await checkSubscription(Number(user.chat_id));

	console.log(check);

	const newUserTask = await UserTasksModel.create({
		task_id,
		user_id
	});
	if (!newUserTask) throw createError('Ошибка при выполнении задания', 500);

	await createBalanceOperation({
		user_id: user.id,
		transaction: task.reward.toString(),
		transaction_comment: 'Начисление за выполнение задания',
		operation: 'add'
	});

	return {
		message: 'Задание успешно выполнено',
		task: newUserTask,
		user
	};
};

export const getUserTasks = async (userId: number) => {
	const user = await getUsers({ id: userId });
	if (!user) throw createError('Пользователь не найден', 404);

	return await UserTasksModel.findAll({ where: { user_id: user.id } });
};
