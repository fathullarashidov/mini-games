import cron from 'node-cron';
import {
	getConfigs,
	incrementCurrentWeek
} from '@/api/services/config.service';
import {
	creditBonusForPromo,
	resetAllUserBalances
} from '@/api/services/user.service';
import { leaderboardWinBonus } from '@/api/services/leaderboard.service';
import { autoEndGames } from '@/api/services/games/zombieRush.service';
import { ConfigModel } from '@/models/config.model';

type CronJobDefinition = {
	name: string;
	defaultHours: number;
	job: () => Promise<void>;
};
const cronJobs: CronJobDefinition[] = [
	{
		name: 'cron_auto_end_games',
		defaultHours: 1,
		job: async () => {
			await autoEndGames();
			console.log('✅ Завершение игр выполнено');
		}
	},
	{
		name: 'cron_promo_bonus',
		defaultHours: 24,
		job: async () => {
			await creditBonusForPromo();
			console.log('✅ Бонусы за рекламу начислены');
		}
	},
	{
		name: 'cron_increment_week',
		defaultHours: process.env.NODE_ENV === 'development' ? 1 : 168, // 7 дней
		job: async () => {
			await leaderboardWinBonus();
			await incrementCurrentWeek();
			await resetAllUserBalances();
			console.log('✅ Текущая неделя обновлена и балансы сброшены');
		}
	}
];

const hoursToCron = (hours: number): string => {
	if (hours < 1 || hours > 720) return '0 * * * *'; // default fallback
	const step = Math.max(1, Math.min(24, hours));
	return `0 */${step} * * *`; // every N hours
};

export const startDynamicCronJobs = async () => {
	const configs: ConfigModel[] = await getConfigs({
		name: cronJobs.map(job => job.name)
	});

	for (const jobDef of cronJobs) {
		const config = configs?.find(c => c.name === jobDef.name);
		const raw = String(config?.value) ?? String(jobDef.defaultHours);
		const hours = parseInt(raw) || jobDef.defaultHours;
		const cronExpr = hoursToCron(hours);

		if (!cron.validate(cronExpr)) {
			console.error(
				`❌ Невалидное cron-выражение для ${jobDef.name}: ${cronExpr}`
			);
			continue;
		}

		cron.schedule(cronExpr, jobDef.job);
		console.log(
			`🕐 Cron "${jobDef.name}" запущен каждые ${hours} ч. (cron: ${cronExpr})`
		);
	}
};
