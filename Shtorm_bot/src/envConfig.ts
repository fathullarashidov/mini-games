import dotenv from 'dotenv';

dotenv.config();

export const API_URL = process.env.API_URL ?? 'api.url';
export const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN ?? 'token';
