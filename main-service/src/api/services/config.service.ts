import { ConfigCreationAttributes, ConfigModel } from '@/models/config.model';
import { FindOptions, Op } from 'sequelize';
import { createError } from '@/utils/createError';
import { UpdateConfigDto } from '@/api/dto/config.dto';

type Filters = {
	id?: number;
	name?: string | string[];
	limit?: number;
};

export const getConfigs = async (filters: Filters): Promise<any> => {
	const { id, name, limit } = filters;

	if (id) {
		return await ConfigModel.findByPk(id);
	}

	if (typeof name === 'string') {
		return await ConfigModel.findOne({ where: { name } });
	}

	if (Array.isArray(name)) {
		return await ConfigModel.findAll({
			where: {
				name: {
					[Op.in]: name
				}
			}
		});
	}

	const options: FindOptions = {};
	if (limit) options.limit = limit;

	return await ConfigModel.findAll(options);
};

export const createConfig = async (
	data: ConfigCreationAttributes
): Promise<ConfigModel> => {
	return await ConfigModel.create(data);
};

export const updateConfigValue = async (dto: UpdateConfigDto): Promise<any> => {
	if (!dto.id && !dto.name) {
		throw createError('Не указан id или name для обновления конфигурации', 400);
	}

	if (dto.id) {
		const config = await ConfigModel.findByPk(dto.id);
		if (!config) {
			throw createError(`Конфигурация с id ${dto.id} не найдена`, 404);
		}
		await config.update({ value: dto.value });
		return config;
	}

	if (dto.name) {
		const config = await ConfigModel.findOne({ where: { name: dto.name } });
		if (!config) {
			throw createError(`Конфигурация с id ${dto.id} не найдена`, 404);
		}
		await config.update({ value: dto.value });
		return config;
	}
};

export const incrementCurrentWeek = async () => {
	let config = await getConfigs({ name: 'current_week' });
	if (!config) {
		await ConfigModel.create({
			name: 'current_week',
			value: 1
		});
		console.log('🆕 Создан config current_week = 1');
	} else {
		config.value += 1;
		await config.save();
		console.log(`✅ Текущая неделя увеличена: ${config.value}`);
	}
};
