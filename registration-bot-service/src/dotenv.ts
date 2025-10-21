import dotenv from 'dotenv';

dotenv.config();

export const dotenvConfig = {
	botToken: process.env.TELEGRAM_BOT_TOKEN || 'token',
	apiUrl: process.env.API_URL,
	clientUrl: process.env.CLIENT_URL || 'http://localhost:5173/'
};
