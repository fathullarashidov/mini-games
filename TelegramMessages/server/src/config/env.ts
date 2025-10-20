import dotenv from 'dotenv';

dotenv.config();

export const envConfig = {
	mode: process.env.MODE || 'development',
	port: process.env.PORT || 5000,

	dbHost: process.env.DB_HOST || 'localhost',
	dbPort: process.env.DB_PORT || '5432',
	dbName: process.env.DB_NAME || 'postgres',
	dbUser: process.env.DB_USER || 'postgres',
	dbPassword: process.env.DB_PASSWORD || 'password',

	telegramBotToken: process.env.TELEGRAM_BOT_TOKEN || '',

	redisHost: process.env.REDIS_HOST || 'localhost',
	redisPort: process.env.REDIS_PORT || '6342',

	mainApiUrl: process.env.MAIN_API_URL || 'localhost'
};
