import { getUsers, updateWallet } from '@/api/services/user.service';
import { WalletLogModel } from '@/models/wallet_log.model';
import { getConfigs } from '@/api/services/config.service';
import { CreateWalletOperationDto } from '@/api/dto/wallet.dto';
import { createError } from '@/utils/createError';
import { FindOptions } from 'sequelize';
import { UserModel } from '@/models/user.model';

type Filters = {
	user_id?: number;
	limit?: number;
};

export const getUserWalletHistory = async ({
	user_id,
	limit
}: Filters): Promise<any> => {
	if (user_id) {
		return WalletLogModel.findAll({ where: { user_id } });
	}
	const options: FindOptions = {};
	if (limit) options.limit = limit;

	return await WalletLogModel.findAll(options);
};

export const createWalletOperation = async (dto: CreateWalletOperationDto) => {
	const user: UserModel = await getUsers({ id: dto.user_id });
	if (!user) createError('Пользователь не найден', 404);

	if (
		!dto.type ||
		(dto.type !== 'withdraw' && dto.type !== 'set' && dto.type !== 'deposit')
	) {
		throw createError(
			'Неверный тип вывода. Доступные типы: set, withdraw, deposit'
		);
	}
	const minimumWithdrawAmount = await getConfigs({
		name: 'minimum_withdraw_amount'
	});
	if (!minimumWithdrawAmount) {
		throw createError('Конфиг минимальная сумма вывода не найдена');
	}

	if (dto.type === 'withdraw') {
		if (BigInt(user.wallet!) < BigInt(dto.amount)) {
			throw createError('Недостаточно средств на кошельке', 400);
		}

		if (BigInt(dto.amount) < BigInt(minimumWithdrawAmount.value)) {
			throw createError(
				`Минимальная сумма вывода ${minimumWithdrawAmount.value}`
			);
		}

		const newWallet = BigInt(user.wallet!) - BigInt(dto.amount);
		const updatedUser = await updateWallet(user.id, newWallet.toString());
		if (!updatedUser) {
			throw createError('Не удалось обновить кошелек пользователя', 500);
		}

		return await WalletLogModel.create({
			user_id: user.id,
			transaction_date: new Date(),
			transaction: BigInt(dto.amount),
			transaction_comment: `Вывод средств с wallet: ${dto.comment}`,
			wallet: updatedUser.wallet!,
			type: dto.withdraw_type || 'card'
		});
	}
	if (dto.type === 'set') {
		const newWallet = BigInt(dto.amount);
		const updatedUser = await updateWallet(user.id, newWallet.toString());
		if (!updatedUser) {
			throw createError('Не удалось обновить кошелек пользователя', 500);
		}

		return await WalletLogModel.create({
			user_id: user.id,
			transaction_date: new Date(),
			transaction: BigInt(dto.amount),
			transaction_comment: `Установка кошелька: ${dto.comment}`,
			wallet: updatedUser.wallet!,
			type: 'Установка кошелька'
		});
	}
	if (dto.type === 'deposit') {
		const newWallet = BigInt(user.wallet!) + BigInt(dto.amount);
		const updatedUser = await updateWallet(user.id, newWallet.toString());
		if (!updatedUser) {
			throw createError('Не удалось обновить кошелек пользователя', 500);
		}

		return await WalletLogModel.create({
			user_id: user.id,
			transaction_date: new Date(),
			transaction: BigInt(dto.amount),
			transaction_comment: `Пополнение кошелька: ${dto.comment}`,
			wallet: updatedUser.wallet!,
			type: 'Пополнение кошелька'
		});
	}
};
