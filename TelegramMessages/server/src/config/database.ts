import { Sequelize } from 'sequelize-typescript';
import { envConfig } from '@/config/env';
import { MessageModel } from '@/models/messages.model';

export const sequelize = new Sequelize({
	host: envConfig.dbHost,
	port: Number(envConfig.dbPort),
	database: envConfig.dbName,
	username: envConfig.dbUser,
	password: envConfig.dbPassword,
	models: [MessageModel],
	dialect: 'postgres',
	logging: envConfig.mode === 'development' ? console.log : false,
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
		// await sequelize.sync({ force: envConfig.mode === 'development' });
		console.log('📦 PostgresSQL connected successfully.');
	} catch (error) {
		console.error('❌ Unable to connect to the database:', error);
		process.exit(1);
	}
};
