import { ZombieRushLogsModel } from '@/models/games/zombieRush/zombie_rush_log.model';
import { ZombieModel } from '@/models/games/zombieRush/zombie.model';
import { getUsers } from '@/api/services/user.service';
import { createError } from '@/utils/createError';
import { FindOptions, Op } from 'sequelize';
import { createBalanceOperation } from '@/api/services/balance.service';

interface StartNewGameResult {
	game: ZombieRushLogsModel;
	zombies: ZombieModel[];
}

interface Filters {
	user_id?: number;
	limit?: number;
}

export const getZombies = async (limit?: number) => {
	const zombies = await ZombieModel.findAll({ limit });

	if (!zombies || zombies.length === 0) {
		throw createError('Зомби не найдены', 404);
	}

	for (let i = zombies.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[zombies[i], zombies[j]] = [zombies[j], zombies[i]];
	}

	return zombies;
};

export const startNewGame = async ({
	user_id
}: {
	user_id: number;
}): Promise<StartNewGameResult> => {
	const user = await getUsers({ id: user_id });
	if (!user) throw createError('Пользователь не найден', 404);

	const unfinishedGame = await ZombieRushLogsModel.findOne({
		where: {
			user_id: user.id,
			is_finished: false
		}
	});
	if (unfinishedGame) throw createError('У вас уже есть активная игра', 409);

	const start = new Date();
	const end = new Date(start.getTime() + 63_000); // 1 минута

	const game = await ZombieRushLogsModel.create({
		user_id: user.id,
		start,
		end,
		killed_zombies: [],
		points: 0,
		is_finished: false
	});

	if (!game) throw createError('Игра не создана', 500);

	const zombies = await getZombies();
	return { game, zombies };
};

export const killZombie = async ({
	game_id,
	user_id,
	zombie_id
}: {
	game_id: string;
	user_id: number;
	zombie_id: number;
}) => {
	const gameLog = await ZombieRushLogsModel.findOne({
		where: { game_id, user_id }
	});
	const zombie = await ZombieModel.findByPk(zombie_id);

	if (!zombie) throw createError('Зомби не найден', 404);
	if (!gameLog) throw createError('Игра не найдена', 404);
	if (gameLog.is_finished) throw createError('Игра уже завершена', 403);

	if (Date.now() > new Date(gameLog.end).getTime()) {
		throw createError('Время игры истекло', 403);
	}
	if (gameLog.killed_zombies.includes(zombie_id))
		throw createError('Зомби уже убит', 409);

	const points = gameLog.points + zombie.points;
	const killed_zombies = [...gameLog.killed_zombies, zombie_id];

	return {
		gameLog: await gameLog.update({ killed_zombies, points })
	};
};

export const getGameHistory = async ({ user_id, limit }: Filters) => {
	if (user_id) {
		const user = await getUsers({ id: user_id });
		if (!user) throw createError('Пользователь не найден', 404);
		return ZombieRushLogsModel.findAll({ where: { user_id } });
	}

	const options: FindOptions = {};
	if (limit) options.limit = limit;

	return await ZombieRushLogsModel.findAll(options);
};

export const autoEndGames = async () => {
	const expiredGames = await ZombieRushLogsModel.findAll({
		where: {
			end: { [Op.lt]: new Date() },
			is_finished: false
		}
	});

	for (const game of expiredGames) {
		try {
			const user = await getUsers({ id: game.user_id });
			if (!user) continue;

			await createBalanceOperation({
				user_id: user.id,
				transaction: game.points.toString(),
				transaction_comment: 'Очки за игру Zombie Rush (автозавершение)',
				operation: 'add'
			});

			await game.update({ is_finished: true });
		} catch (err) {
			console.error(`❌ Ошибка при автозавершении игры ${game.game_id}:`, err);
		}
	}
};

export const endGame = async ({
	game_id,
	user_id
}: {
	game_id: string;
	user_id: number;
}) => {
	const game = await ZombieRushLogsModel.findOne({
		where: { game_id, user_id }
	});
	const user = await getUsers({ id: user_id });

	if (!game || !user)
		throw createError('Пользователь или игра не найдены', 404);
	if (game.is_finished) throw createError('Игра уже закончена', 400);

	await createBalanceOperation({
		user_id: user.id,
		transaction: game.points.toString(),
		transaction_comment: 'Очки за игру Zombie Rush (конец игры)',
		operation: 'add'
	});

	return await game.update({ is_finished: true });
};
