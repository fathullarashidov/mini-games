import {
	creditBonusForPromo,
	resetAllUserBalances
} from '@/api/services/user.service';
import { leaderboardWinBonus } from '@/api/services/leaderboard.service';
import { incrementCurrentWeek } from '@/api/services/config.service';
import { autoEndGames } from '@/api/services/games/zombieRush.service';

export const jobHandlers: Record<string, () => Promise<void>> = {
	reset_balances: async () => {
		await resetAllUserBalances();
		console.log('💰 Балансы пользователей сброшены');
	},
	increment_week: async () => {
		await leaderboardWinBonus();
		await incrementCurrentWeek();
		console.log('📅 Неделя обновлена');
	},
	auto_end_games: async () => {
		await autoEndGames();
	},
	promo_bonus: async () => {
		await creditBonusForPromo();
	}
};
