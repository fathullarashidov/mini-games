import { UserModel } from '@/models/user.model';
import { getConfigs } from '@/api/services/config.service';
import { FindOptions } from 'sequelize';
import { CreateUserDto } from '@/api/dto/user.dto';
import { ConfigAttributes, ConfigModel } from '@/models/config.model';
import { createError } from '@/utils/createError';
import {
	createReferralLog,
	getMarketingReferral
} from '@/api/services/referral.service';
import { createBalanceOperation } from '@/api/services/balance.service';

type Filters = {
	id?: number;
	phone?: string;
	chat_id?: string;
	username?: string;
	limit?: number;
};

export const getUsers = async (filters: Filters): Promise<any> => {
	const { id, phone, chat_id, username, limit } = filters;

	if (id) {
		return UserModel.findByPk(id);
	}
	if (username) {
		return UserModel.findOne({ where: { username } });
	}
	if (chat_id) {
		const chatIdBigInt = BigInt(chat_id);
		return UserModel.findOne({ where: { chat_id: chatIdBigInt } });
	}
	if (phone) {
		const phoneBigInt = BigInt(phone);
		return UserModel.findOne({ where: { phone: phoneBigInt } });
	}

	const options: FindOptions = {};
	if (limit) options.limit = limit;
	return UserModel.findAll(options);
};

export const createUser = async (dto: CreateUserDto): Promise<UserModel> => {
	const balanceConfig: ConfigAttributes = await getConfigs({
		name: 'starter_balance'
	});
	if (
		!balanceConfig ||
		balanceConfig.value === undefined ||
		balanceConfig.value === null
	) {
		throw createError('Стартовый баланс не найден или не задан');
	}
	const username = await getUsers({ username: dto.username });
	const chatId = await getUsers({ chat_id: dto.chat_id });

	if (dto.phone) {
		const phoneUser = await getUsers({ phone: dto.phone });
		if (phoneUser) {
			throw createError(
				'Пользователь с таким номером телефона уже зарегистрирован'
			);
		}
	}
	if (username)
		throw createError(
			'Пользователь с таким именем пользователя уже зарегистрирован'
		);
	if (chatId)
		throw createError('Пользователь с таким chat_id уже зарегистрирован');

	const chatIdBigInt = BigInt(dto.chat_id);
	const phoneBigInt = dto.phone ? BigInt(dto.phone) : undefined;
	const balanceBigInt =
		BigInt(balanceConfig.value.toString()) || BigInt('100000');

	const user = await UserModel.create({
		chat_id: chatIdBigInt,
		username: dto.username,
		language: dto.language,
		phone: phoneBigInt,
		promo_accepted: true,
		ref: dto.ref,
		balance: balanceBigInt
	});

	return user;
};

export const referralRegistration = async (
	dto: CreateUserDto
): Promise<UserModel> => {
	if (dto.ref) {
		const bonusConfig: ConfigModel = await getConfigs({
			name: 'referral_bonus'
		});
		if (!bonusConfig) {
			throw createError('Конфиг не найден', 404);
		}

		const bonus_referral = bonusConfig.value || 50000;

		const prefix = dto.ref[0];
		const refId = parseInt(dto.ref.slice(1));

		if (prefix === 'm') {
			const user = await createUser(dto);
			if (!user) throw createError('Не удалось создать пользователя', 500);

			const marketing = await getMarketingReferral({ id: refId });
			if (!marketing) {
				throw createError('Реклама не найдена');
			}

			await Promise.all([
				createReferralLog({
					inviter_id: dto.ref,
					invited_id: user.id
				}),
				createBalanceOperation({
					user_id: user.id,
					transaction: bonus_referral.toString(),
					transaction_comment: `Начисление за регистрацию по реферальной ссылке рекламы: ${marketing}`,
					operation: 'add'
				})
			]);

			return user;
		}

		if (prefix === 'u') {
			const inviter = await getUsers({ id: refId });
			if (!inviter) {
				throw createError('Пользователь не найдены', 404);
			}

			const newUser = await createUser(dto);
			if (!newUser) throw createError('Не удалось создать пользователя', 500);

			await createReferralLog({
				inviter_id: dto.ref,
				invited_id: newUser.id
			});

			await Promise.all([
				createBalanceOperation({
					user_id: newUser.id,
					transaction: bonus_referral.toString(),
					transaction_comment: `Начисление за регистрацию от пользователя: ${inviter.username}`,
					operation: 'add'
				}),
				createBalanceOperation({
					user_id: inviter.id,
					transaction: bonus_referral.toString(),
					transaction_comment: `Бонус за приглашение: ${newUser.username}`,
					operation: 'add'
				})
			]);

			return newUser;
		}
	}

	const user = await createUser(dto);
	if (!user) throw createError('Не удалось создать пользователя', 500);

	return user;
};

export const updateBalance = async (
	id: number,
	balance: string
): Promise<any> => {
	const user = await UserModel.findByPk(id);
	if (!user) throw createError('Пользователь не найден', 404);

	const balanceBigInt = BigInt(balance);

	await user.update({ balance: balanceBigInt });

	return {
		...user.toJSON(),
		balance: user.balance!.toString(),
		wallet: user.wallet!.toString(),
		chat_id: user.chat_id.toString()
	};
};

export const updateWallet = async (
	id: number,
	wallet: string
): Promise<UserModel | null> => {
	const user = await UserModel.findByPk(id);
	if (!user) return null;

	const walletBigInt = BigInt(wallet);

	await user.update({ wallet: walletBigInt });
	return user;
};

export const updateBoost = async (
	id: number,
	boosts: number
): Promise<UserModel | null> => {
	const user = await UserModel.findByPk(id);
	if (!user) return null;

	await user.update({ boosts });
	return user;
};

export const resetAllUserBalances = async () => {
	const { value }: ConfigAttributes = await getConfigs({
		name: 'weekly_balance_reset'
	});
	if (!value) {
		console.warn(
			'⚠️ Не найден config "weekly_balance_reset", баланс не обновлён'
		);
		return;
	}
	await UserModel.update({ balance: BigInt(value) }, { where: {} });

	console.log(`💰 Баланс обновлён до: ${value}`);
};

export const creditBonusForPromo = async () => {
	const bonusConfig: ConfigAttributes = await getConfigs({
		name: 'promo_bonus'
	});
	const bonus = bonusConfig.value ?? 50000;

	const users = await UserModel.findAll({ where: { promo_accepted: true } });

	if (users.length === 0) {
		throw createError('Нет пользователей с активной промо');
	}

	users.map(async user => {
		await createBalanceOperation({
			user_id: user.id,
			transaction: bonus.toString(),
			transaction_comment: 'Начисление баллов за просмотр рекламы',
			operation: 'add'
		});
	});

	return true;
};
