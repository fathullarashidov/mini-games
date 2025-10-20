import { GameModel } from '@/models/games/games.model';
import { FindOptions } from 'sequelize';

interface Filters {
	limit?: number;
	name?: string;
	id?: number;
}

export const getGames = async (filters: Filters): Promise<any> => {
	const { limit, name, id } = filters;

	if (name) {
		return await GameModel.findOne({ where: { name } });
	}
	if (id) {
		return await GameModel.findByPk(id);
	}
	const options: FindOptions = {};
	if (limit) options.limit = limit;
	return await GameModel.findAll(options);
};

export const createGame = async (game: GameModel): Promise<GameModel> => {
	return await GameModel.create(game);
};
