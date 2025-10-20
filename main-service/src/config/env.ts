import dotenv from 'dotenv';

dotenv.config();

export const config = {
	mode: process.env.MODE || 'development',
	port: process.env.PORT || 3000,

	dbHost: process.env.DB_HOST || 'localhost',
	dbPort: process.env.DB_PORT || '5432',
	dbName: process.env.DB_NAME || 'postgres',
	dbUser: process.env.DB_USER || 'postgres',
	dbPassword: process.env.DB_PASSWORD || 'password'
};
