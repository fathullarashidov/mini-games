import { connectToDatabase } from '@/config/database';
import { seedConfigs } from './config.seeder';
import { seedGames } from '@/seeders/games.seeder';
import { seedZombies } from '@/seeders/zombie.seeder';

const runSeeders = async () => {
	await connectToDatabase();
	await seedConfigs();
	await seedGames();
	await seedZombies();
	// await другие сидеры
	console.log('🌱 Все сидеры выполнены');
	process.exit(0);
};

runSeeders().catch(error => {
	console.error('❌ Ошибка при запуске сидеров:', error);
	process.exit(1);
});
