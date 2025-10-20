import {
	ReferralLogModel,
	ReferralLogModelCreation
} from '@/models/referral_logs.model';
import { createError } from '@/utils/createError';
import { FindOptions } from 'sequelize';
import { MarketingModel } from '@/models/marketing.model';
import { CreateMarketingDto, UpdateMarketingDto } from '@/api/dto/referral.dto';

type Filters = {
	inviter_id?: number;
	invited_id?: number;
	limit?: number;
	bonus_given?: boolean;
};

type getMarketingReferralFilters = {
	id?: number;
	name?: string;
	startingDate?: Date;
	endingDate?: Date;
	limit?: number;
};

type deleteMarketingReferralFilters = {
	id?: number;
	name?: string;
};

export const getMarketingReferral = async (
	filters: getMarketingReferralFilters
) => {
	const options: FindOptions = {};
	if (filters.limit) options.limit = filters.limit;

	if (filters.id) {
		const marketing = await MarketingModel.findByPk(filters.id, options);
		if (!marketing) {
			throw createError('Не удалось найти рекламу', 404);
		}
		return {
			id: marketing.id,
			name: marketing.name,
			description: marketing.description,
			startingDate: marketing.startingDate,
			endingDate: marketing.endingDate,
			link: `https://t.me/StormiGame_bot?start=m${marketing.id}`
		};
	}
	if (filters.name) {
		const marketing = await MarketingModel.findOne({
			where: { name: filters.name },
			...options
		});
		if (!marketing) {
			throw createError('Не удалось найти рекламу', 404);
		}
		return {
			id: marketing.id,
			name: marketing.name,
			description: marketing.description,
			startingDate: marketing.startingDate,
			endingDate: marketing.endingDate,
			link: `https://t.me/StormiGame_bot?start=m${marketing.id}`
		};
	}
	if (filters.startingDate || filters.endingDate) {
		const marketing = await MarketingModel.findAll({
			where: {
				startingDate: filters.startingDate,
				endingDate: filters.endingDate
			},
			...options
		});

		return marketing.map(item => ({
			id: item.id,
			name: item.name,
			description: item.description,
			startingDate: item.startingDate,
			endingDate: item.endingDate,
			link: `https://t.me/StormiGame_bot?start=m${item.id}`
		}));
	}

	const marketing = await MarketingModel.findAll(options);

	return marketing.map(item => ({
		id: item.id,
		name: item.name,
		description: item.description,
		startingDate: item.startingDate,
		endingDate: item.endingDate,
		link: `https://t.me/StormiGame_bot?start=m${item.id}`
	}));
};

export const createMarketingReferral = async (dto: CreateMarketingDto) => {
	const marketing = await MarketingModel.create(dto);
	if (!marketing) {
		throw createError('Не удалось создать маркетинг', 500);
	}

	return {
		id: marketing.id,
		name: marketing.name,
		description: marketing.description,
		startingDate: marketing.startingDate,
		endingDate: marketing.endingDate,
		link: `https://t.me/StormiGame_bot?start=m${marketing.id}`
	};
};

export const updateMarketingReferral = async (dto: UpdateMarketingDto) => {
	if (!dto.id && !dto.name) {
		throw createError('Не указан ID или название маркетинга', 400);
	}

	if (dto.id) {
		const marketing = await MarketingModel.findByPk(dto.id);
		if (!marketing) {
			throw createError('Маркетинг не найден', 404);
		}

		await marketing.update(dto);
		return {
			id: marketing.id,
			name: marketing.name,
			description: marketing.description,
			startingDate: marketing.startingDate,
			endingDate: marketing.endingDate,
			link: `https://t.me/StormiGame_bot?start=m${marketing.id}`
		};
	}
	if (dto.name) {
		const marketing = await MarketingModel.findOne({
			where: { name: dto.name }
		});
		if (!marketing) {
			throw createError('Маркетинг не найден', 404);
		}

		await marketing.update(dto);
		return {
			id: marketing.id,
			name: marketing.name,
			description: marketing.description,
			startingDate: marketing.startingDate,
			endingDate: marketing.endingDate
		};
	}
	throw createError('Не удалось обновить маркетинг', 500);
};

export const deleteMarketingReferral = async (
	filters: deleteMarketingReferralFilters
) => {
	if (!filters.id && !filters.name) {
		throw createError('Не указан ID или название маркетинга', 400);
	}

	if (filters.id) {
		const marketing = await MarketingModel.findByPk(filters.id);
		if (!marketing) {
			throw createError('Маркетинг не найден', 404);
		}

		await marketing.destroy();
		return { message: 'Маркетинг успешно удалён' };
	}

	if (filters.name) {
		const marketing = await MarketingModel.findOne({
			where: { name: filters.name }
		});
		if (!marketing) {
			throw createError('Маркетинг не найден', 404);
		}

		await marketing.destroy();
		return { message: 'Маркетинг успешно удалён' };
	}
	throw createError('Не удалось удалить маркетинг', 500);
};

export const createReferralLog = async (dto: ReferralLogModelCreation) => {
	const existing = await ReferralLogModel.findOne({
		where: {
			invited_id: dto.invited_id
		}
	});

	if (existing) {
		throw createError(
			'Реферальный лог для этого пользователя уже существует',
			400
		);
	}

	return ReferralLogModel.create(dto);
};

export const getReferralLogs = async ({
	invited_id,
	inviter_id,
	bonus_given,
	limit
}: Filters) => {
	const options: FindOptions = {};
	if (limit) options.limit = limit;

	if (inviter_id) {
		return ReferralLogModel.findAll({
			where: { inviter_id },
			...options
		});
	}
	if (invited_id) {
		return ReferralLogModel.findAll({
			where: { invited_id },
			...options
		});
	}
	if (bonus_given) {
		return ReferralLogModel.findAll({
			where: { bonus_given },
			...options
		});
	}

	return ReferralLogModel.findAll(options);
};
