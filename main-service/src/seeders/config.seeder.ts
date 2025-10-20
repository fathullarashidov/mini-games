import { ConfigModel } from '@/models/config.model';

export const seedConfigs = async () => {
	await ConfigModel.create({
		name: 'current_week',
		value: 0
	});
	await ConfigModel.create({
		name: 'boost_cost',
		value: 300
	});
	await ConfigModel.create({
		name: 'starter_balance',
		value: 100000
	});
	await ConfigModel.create({
		name: 'minimum_withdraw_amount',
		value: 100000
	});
	await ConfigModel.create({
		name: 'weekly_balance_reset',
		value: 100000
	});
	await ConfigModel.create({
		name: 'promo_bonus',
		value: 50000
	});

	// Leaderboard winners prizes
	await ConfigModel.create({
		name: 'first_leader',
		value: 250000
	});
	await ConfigModel.create({
		name: 'second_leader',
		value: 150000
	});
	await ConfigModel.create({
		name: 'third_leader',
		value: 100000
	});

	await ConfigModel.create({
		name: 'referral_bonus',
		value: 500000
	});

	// 2048 game configs
	await ConfigModel.create({
		name: 'game2048_columns',
		value: 4
	});
	await ConfigModel.create({
		name: 'game2048_rows',
		value: 4
	});
	await ConfigModel.create({
		name: 'score_ratio',
		value: 100
	});

	// Minesweeper game configs
	await ConfigModel.create({
		name: 'minesweeper_columns',
		value: 8
	});
	await ConfigModel.create({
		name: 'minesweeper_rows',
		value: 10
	});

	await ConfigModel.create({
		name: 'multiplicator',
		value: 10
	});
	await ConfigModel.create({
		name: 'win_points',
		value: 10000
	});
	await ConfigModel.create({
		name: 'lose_points',
		value: 3000
	});
	console.log('✅ Конфиги засеяны');
};
