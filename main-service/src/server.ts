import app from './app';
import { connectToDatabase } from './config/database';
import { config } from './config/env';
import 'module-alias/register';
import { startIncrementWeekJob } from '@/config/increment-week.cron';

const PORT = config.port || 8000;

const bootstrap = async () => {
	await connectToDatabase();
	startIncrementWeekJob();

	app.listen(PORT, () => {
		console.log(`Server is running on port ${PORT}`);
	});
};

bootstrap();
