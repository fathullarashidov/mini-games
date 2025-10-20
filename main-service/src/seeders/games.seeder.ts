import { GameModel } from '@/models/games/games.model';

export const seedGames = async () => {
	await GameModel.create({
		name: 'Zombie Rush',
		description:
			'2D пиксельная игра в стиле аркады, где игрок нажимает на сверху падающих зомби',
		is_active: true
	});
	console.log('✅ Игры засеяны');
};
