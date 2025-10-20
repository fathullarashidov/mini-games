import { AdminsModel } from '@/models/admins.model';
import { FindOptions } from 'sequelize';
import { createError } from '@/utils/createError';
import { CreateAdminDto, UpdateAdminDto } from '@/api/dto/admins.dto';

type Filters = {
	id?: number;
	username?: string;
	limit?: number;
};

export const getAdmins = async (
	filters: Filters
): Promise<AdminsModel | AdminsModel[] | null> => {
	const { id, username, limit } = filters;

	if (id) {
		return await AdminsModel.findByPk(id);
	}

	if (username) {
		return await AdminsModel.findOne({ where: { username } });
	}

	const options: FindOptions = {};
	if (limit) options.limit = limit;

	return await AdminsModel.findAll(options);
};

export const createAdmin = async (
	dto: CreateAdminDto
): Promise<AdminsModel> => {
	const existing = await AdminsModel.findOne({
		where: { username: dto.username }
	});
	if (existing) {
		throw createError('Администратор с таким username уже существует');
	}
	return await AdminsModel.create(dto);
};

export const updateAdmin = async (
	dto: UpdateAdminDto
): Promise<AdminsModel> => {
	const admin = await AdminsModel.findByPk(dto.id);
	if (!admin) {
		throw createError('Администратор не найден');
	}

	// Обновляем только переданные поля
	if (dto.username !== undefined) admin.username = dto.username;
	if (dto.password !== undefined) admin.password = dto.password;

	await admin.save();
	return admin;
};

export const deleteAdmin = async ({ id }: { id: number }): Promise<any> => {
	const admin = await AdminsModel.findByPk(id);
	if (!admin) {
		throw createError('Администратор не найден');
	}
	await admin.destroy();

	return { message: 'Удалён', status: 'ok' };
};

export const loginAdmin = async (dto: CreateAdminDto): Promise<AdminsModel> => {
	const admin = await AdminsModel.findOne({
		where: { username: dto.username }
	});

	if (!admin || dto.password !== admin.password) {
		throw createError('Неверное имя пользователя или пароль');
	}

	return admin;
};
