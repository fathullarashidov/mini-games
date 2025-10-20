import cron from 'node-cron';
import { config } from '@/config/env';
import { incrementCurrentWeek } from '@/api/services/config.service';
import {
	creditBonusForPromo,
	resetAllUserBalances
} from '@/api/services/user.service';
import { leaderboardWinBonus } from '@/api/services/leaderboard.service';
import { autoEndGames } from '@/api/services/games/zombieRush.service';

export const startIncrementWeekJob = () => {
	const cronPeriod = config.mode === 'development' ? '0 * * * *' : '0 0 * * 1';

	cron.schedule(
		cronPeriod,
		async () => {
			try {
				await leaderboardWinBonus();
				await incrementCurrentWeek();
				await resetAllUserBalances();
			} catch (error) {
				console.error('❌ Ошибка при обновлении current_week:', error);
			}
		},
		{
			timezone: 'Asia/Tashkent'
		}
	);

	console.log(
		'🕐 Cron-задача для current_week запущена (каждую часу в режиме разработки, каждую неделю в продакшене)'
	);
};

cron.schedule(
	'* * * * *',
	async () => {
		await autoEndGames();
		console.log('Автоматическое завершение игр выполнено');
	},
	{
		timezone: 'Asia/Tashkent'
	}
);

cron.schedule(
	'0 */3 * * *',
	async () => {
		await creditBonusForPromo();
		console.log('Начисление бонусов за рекламу выполнено (каждые 3 часа)');
	},
	{
		timezone: 'Asia/Tashkent'
	}
);
