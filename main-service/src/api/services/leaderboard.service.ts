import { UserModel } from '@/models/user.model';
import { sequelize } from '@/config/database';
import { QueryTypes } from 'sequelize';
import { getUsers } from '@/api/services/user.service';
import { getConfigs } from '@/api/services/config.service';
import { createError } from '@/utils/createError';
import { WeekRatingModel } from '@/models/week_rating.model';
import { createWalletOperation } from '@/api/services/wallet.service';

export const getLeaderboard = async (limit?: number): Promise<UserModel[]> => {
	return await UserModel.findAll({
		order: [['balance', 'DESC']],
		limit: limit || undefined
	});
};

export const getLeaderBoardWiners = async (user_id?: number) => {
	const leaderboard = await getLeaderboard(3);

	if (!leaderboard || leaderboard.length < 3) {
		throw createError('Недостаточно участников в таблице лидеров', 400);
	}

	const result = leaderboard.map(user => ({
		id: user.id,
		username: user.username,
		balance: user.balance,
		position: leaderboard.indexOf(user) + 1
	}));

	if (user_id) {
		const userInTop = leaderboard.some(user => user.id === user_id);

		if (!userInTop) {
			const fullLeaderboard = await getLeaderboard();
			const userIndex = fullLeaderboard.findIndex(user => user.id === user_id);

			if (userIndex !== -1) {
				const user = fullLeaderboard[userIndex];
				result.push({
					id: user.id,
					username: user.username,
					balance: user.balance,
					position: userIndex + 1
				});
			}
		}
	}

	return result;
};

export const getUserPosition = async (
	user_id: number
): Promise<{ position: number; user: UserModel }> => {
	const user = await getUsers({ id: user_id });

	if (!user) {
		throw createError('Пользователь не найден', 404);
	}

	const result = (await sequelize.query<{ position: number }>(
		`SELECT position FROM (
      SELECT 
        id, 
        ROW_NUMBER() OVER (ORDER BY balance DESC) as position
      FROM users
    ) as ranked 
    WHERE id = :userId`,
		{
			replacements: { userId: user.id },
			plain: true,
			type: QueryTypes.SELECT
		}
	)) as unknown as { position: number };

	return {
		position: result?.position || 0,
		user: user.toJSON()
	};
};

export const leaderboardWinBonus = async () => {
	const currentWeekConfig = await getConfigs({ name: 'current_week' });
	const leaderboard = await getLeaderboard(3);
	if (leaderboard.length < 3) {
		throw createError('Недостаточно участников в таблице лидеров', 400);
	}
	if (!currentWeekConfig || !currentWeekConfig.value) {
		throw createError('Текущая неделя не настроена в конфиге');
	}

	// Получаем все призы за раз
	const prizes = await Promise.all([
		getConfigs({ name: 'first_leader' }),
		getConfigs({ name: 'second_leader' }),
		getConfigs({ name: 'third_leader' })
	]);

	// Проверяем наличие всех призов
	if (prizes.some(prize => !prize)) {
		throw createError('Не все призы настроены в конфигах');
	}

	// Начисляем призы всем 3 победителям
	await Promise.all(
		leaderboard.map(async (user, index) => {
			const position = index + 1;
			const prize = prizes[index];

			if (!prize) {
				console.error(`Приз за ${position} место не найден`);
				return;
			}

			try {
				if (!user.wallet) {
					throw createError('Кашелек пользователя не найден', 404);
				}
				const currentWallet = BigInt(user.wallet);
				const prizeAmount = BigInt(prize.value);
				const newWallet = currentWallet + prizeAmount;

				await WeekRatingModel.create({
					user_id: user.id,
					week: currentWeekConfig.value,
					week_points: user.balance || BigInt(0)
				});

				// Обновляем кошелек
				await createWalletOperation({
					user_id: user.id,
					type: 'deposit',
					comment: 'Победа в недельном рейтинге',
					amount: newWallet.toString()
				});

				console.log(
					`💰 Начислено ${prizeAmount} пользователю ${user.username}`
				);
			} catch (error) {
				console.error(`Ошибка начисления приза за ${position} место:`, error);
			}
		})
	);
};
