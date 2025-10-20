import { ZombieModel } from '@/models/games/zombieRush/zombie.model';

export const seedZombies = async () => {
	for (let i = 0; i < 180; i++) {
		await ZombieModel.create({
			name: 'Обычный зомби',
			description: 'Стандартная одежда (рваная), зелёная кожа',
			required_clicks: 1,
			points: 100
		});
	}

	for (let i = 0; i < 120; i++) {
		await ZombieModel.create({
			name: 'Зомби с дискошаром',
			description: 'Световые эффекты (радужные отблески)',
			required_clicks: 1,
			points: 250
		});
	}

	for (let i = 0; i < 96; i++) {
		await ZombieModel.create({
			name: 'Зомби-девушка',
			description: 'Блондинка, ярко-красная помада',
			required_clicks: 1,
			points: 500
		});
	}
	for (let i = 0; i < 4; i++) {
		await ZombieModel.create({
			name: 'Зомби-гигант',
			description: 'Массивные руки/плечи',
			required_clicks: 15,
			points: 10000
		});
	}

	console.log('✅ Зомби засеяны');
};
