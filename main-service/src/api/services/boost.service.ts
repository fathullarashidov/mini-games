import { getUsers, updateBoost } from '@/api/services/user.service';
import { getConfigs } from '@/api/services/config.service';
import { createError } from '@/utils/createError';
import { createBalanceOperation } from '@/api/services/balance.service';

export const buyBoost = async (user_id: number, boostAmount: number) => {
	const boostPriceConfig = await getConfigs({ name: 'boost_cost' });
	const currentWeekConfig = await getConfigs({ name: 'current_week' });
	const user = await getUsers({ id: user_id });

	if (!boostPriceConfig) {
		throw createError('❌ Конфигурация "boost_price" не найдена', 404);
	}
	if (!user) {
		throw createError(`❌ Пользователь с ID ${user_id} не найден`, 404);
	}
	if (!currentWeekConfig) {
		throw createError('❌ Конфигурация "current_week" не найдена', 404);
	}

	const boostPrice = BigInt(boostPriceConfig.value);
	const totalPrice = boostPrice * BigInt(boostAmount);
	const userBalance = BigInt(user.balance);

	if (userBalance < totalPrice) {
		throw createError('❌ Недостаточно средств для покупки буста', 400);
	}

	const newBoosts = (user.boosts || 0) + boostAmount;

	const updatedUser = await updateBoost(user.id, newBoosts);

	if (!updatedUser) {
		throw createError(
			'❌ Не удалось обновить количество бустов пользователя',
			500
		);
	}

	await createBalanceOperation({
		user_id: user.id,
		transaction: totalPrice.toString(),
		transaction_comment: 'Покупка бустов',
		operation: 'subtract'
	});

	console.log(
		`✅ Пользователь ${user_id} купил ${boostAmount} буст(ов) за ${totalPrice}`
	);
};
