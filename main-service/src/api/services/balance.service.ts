import { BalanceLogModel } from '@/models/balance_log.model';
import { getUsers, updateBalance } from '@/api/services/user.service';
import { getConfigs } from '@/api/services/config.service';
import { createError } from '@/utils/createError';
import { CreateBalanceOperationDto } from '@/api/dto/balance.dto';
import { UserModel } from '@/models/user.model';
import { stringifyBigInts } from '@/utils/stringifyBigInts';

export const getUserBalanceHistory = async (
	user_id: number,
	limit?: number
): Promise<BalanceLogModel[]> => {
	return await BalanceLogModel.findAll({
		where: { user_id },
		limit: limit || 10
	});
};

export const createBalanceOperation = async (
	data: CreateBalanceOperationDto
): Promise<any> => {
	const user: UserModel = await getUsers({ id: data.user_id });
	if (!user) {
		throw createError('Пользователь не найден', 404);
	}

	const currentWeek = await getConfigs({ name: 'current_week' });
	if (!currentWeek) {
		throw createError('Конфигурация текущей недели не найдена', 404);
	}

	if (
		data.operation !== 'add' &&
		data.operation !== 'subtract' &&
		data.operation !== 'set'
	) {
		throw createError(
			'Неверная операция. Допустимые операции: add, subtract, set',
			400
		);
	}

	if (data.operation === 'set') {
		const user = await updateBalance(data.user_id, data.transaction);
		if (!user) {
			throw createError('Не удалось обновить баланс пользователя', 500);
		}
		const transactionBigInt = BigInt(data.transaction);
		const log = await BalanceLogModel.create({
			user_id: data.user_id,
			transaction: transactionBigInt,
			transaction_comment: data.transaction_comment,
			transaction_date: new Date(),
			week: currentWeek.value,
			balance: user.balance!
		});
		return stringifyBigInts(log.toJSON());
	}

	if (data.operation === 'add') {
		const user: UserModel = await getUsers({ id: data.user_id });
		if (user.balance === null || user.balance === undefined) {
			throw createError('Баланс пользователя не найден', 404);
		}
		const newBalance = BigInt(user.balance) + BigInt(data.transaction);
		// console.log('newBalance', newBalance);
		// console.log('newBalance', newBalance.toString());

		if (newBalance < 0) {
			throw createError('Баланс не может быть отрицательным', 400);
		}
		const updatedUser = await updateBalance(
			data.user_id,
			newBalance.toString()
		);
		if (!updatedUser) {
			throw createError('Не удалось обновить баланс пользователя', 500);
		}
		const log = await BalanceLogModel.create({
			user_id: data.user_id,
			transaction: BigInt(data.transaction),
			transaction_comment: data.transaction_comment,
			transaction_date: new Date(),
			week: currentWeek.value,
			balance: updatedUser.balance!
		});

		return stringifyBigInts(log.toJSON());
	}

	if (data.operation === 'subtract') {
		if (BigInt(user.balance!) < BigInt(data.transaction)) {
			throw createError('Недостаточно средств для вычитания', 400);
		}
		const newBalance = BigInt(user.balance!) - BigInt(data.transaction);
		const updatedUser = await updateBalance(
			data.user_id,
			newBalance.toString()
		);
		if (!updatedUser) {
			throw createError('Не удалось обновить баланс пользователя', 500);
		}
		const log = await BalanceLogModel.create({
			user_id: data.user_id,
			transaction: BigInt(data.transaction),
			transaction_comment: data.transaction_comment,
			transaction_date: new Date(),
			week: currentWeek.value,
			balance: updatedUser.balance!
		});

		return stringifyBigInts(log.toJSON());
	}

	return createError('Неизвестная ошибка при создании операции', 500);
};
