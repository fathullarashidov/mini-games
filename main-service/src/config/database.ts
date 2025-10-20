import { Sequelize } from 'sequelize-typescript';
import { config } from './env';
import { UserModel } from '@/models/user.model';
import { ConfigModel } from '@/models/config.model';
import { BalanceLogModel } from '@/models/balance_log.model';
import { BoostModel } from '@/models/boost.model';
import { WeekRatingModel } from '@/models/week_rating.model';
import { MassageModel } from '@/models/message.model';
import { ZombieModel } from '@/models/games/zombieRush/zombie.model';
import { GameModel } from '@/models/games/games.model';
import { WalletLogModel } from '@/models/wallet_log.model';
import { ZombieRushLogsModel } from '@/models/games/zombieRush/zombie_rush_log.model';
import { TasksModel } from '@/models/tasks/tasks.model';
import { UserTasksModel } from '@/models/tasks/user_tasks.model';
import { ReferralLogModel } from '@/models/referral_logs.model';
import { Game2048LogsModel } from '@/models/games/game-2048-log.model';
import { MinesweeperLogsModel } from '@/models/games/minesweeper-log.model';
import { ScheduledJobModel } from '@/models/scheduled_jobs.model';
import { MarketingModel } from '@/models/marketing.model';
import { AdminsModel } from '@/models/admins.model';

export const sequelize = new Sequelize({
	host: config.dbHost,
	port: Number(config.dbPort),
	database: config.dbName,
	username: config.dbUser,
	password: config.dbPassword,
	models: [
		UserModel,
		ConfigModel,
		BalanceLogModel,
		WalletLogModel,
		BoostModel,
		WeekRatingModel,
		MassageModel,
		GameModel,
		ZombieModel,
		ZombieRushLogsModel,
		TasksModel,
		UserTasksModel,
		ReferralLogModel,
		Game2048LogsModel,
		MinesweeperLogsModel,
		ScheduledJobModel,
		ReferralLogModel,
		MarketingModel,
		AdminsModel
	],
	dialect: 'postgres',
	logging: config.mode === 'development',
	pool: {
		max: 10,
		min: 0,
		acquire: 30000,
		idle: 10000
	}
});

export const connectToDatabase = async () => {
	try {
		await sequelize.authenticate();
		await sequelize.sync({ force: config.mode === "development" });
		console.log('📦 PostgresSQL connected successfully.');
	} catch (error) {
		console.error('❌ Unable to connect to the database:', error);
		process.exit(1);
	}
};
