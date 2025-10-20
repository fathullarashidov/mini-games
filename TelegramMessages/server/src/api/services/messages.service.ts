import { MessageModel, MessagesModelAttributes } from '@/models/messages.model';
import { FindOptions } from 'sequelize';
import { createError } from '@/utils/createError';
import { CreateMessageDto, SendMessageDto } from '@/api/dto/messages.dto';
// import { sendTelegramMessage } from '@/utils/sendTelegramMessage';

type Filters = {
	id?: number;
	name?: string;
	limit?: number;
};

const getByPk = async (id: number): Promise<MessagesModelAttributes | null> => {
	const message = MessageModel.findByPk(id);
	if (!message) throw createError(`Сообщение с id: "${id}", не найден`, 404);
	return message;
};

const getByName = async (
	name: string
): Promise<MessagesModelAttributes | null> => {
	const message = MessageModel.findOne({ where: { name } });
	if (!message)
		throw createError(`Сообщение с названием: "${name}", не найден`, 404);
	return message;
};

const getAll = async (
	options: FindOptions
): Promise<MessagesModelAttributes[] | null> => {
	const messages = MessageModel.findAll(options);
	if (!messages) throw createError(`Сообщения не найдены`, 404);
	return messages;
};

export const getMessages = async ({ id, name, limit }: Filters) => {
	if (id) {
		return getByPk(id);
	}
	if (name) {
		return getByName(name);
	}

	const options: FindOptions = {};
	if (limit) options.limit = limit;
	return getAll(options);
};

export const createMessage = async (
	dto: CreateMessageDto
): Promise<MessagesModelAttributes | null> => {
	const messageName = getByName(dto.name);
	if (messageName)
		throw createError(
			`Сообщение с названием: "${messageName}" уже существует`,
			404
		);

	const message = await MessageModel.create(dto);
	if (!message) throw createError('Ошибка при создании сообщения', 400);
	return message;
};

export const sendMessage = async (dto: SendMessageDto): Promise<string> => {
	const message = await getByPk(dto.message_id);
	if (!message) throw createError('Сообщение не найдено', 404);

	const where: any = {};
	if (dto.filter) {
		const { language, promo_accepted, ref, boosts, balance, wallet } =
			dto.filter;
		if (language) where.language = language;
		if (promo_accepted !== undefined) where.promo_accepted = promo_accepted;
		if (ref) where.ref = ref;
		if (boosts !== undefined) where.boosts = boosts;
		if (balance !== undefined) where.balance = balance;
		if (wallet !== undefined) where.wallet = wallet;
	}

	// const users = await UserModel.findAll({ where });

	// if (!users.length)
	// 	throw createError('Подходящие пользователи не найдены', 404);
	//
	// for (const user of users) {
	// 	const text = user.language === 'uz' ? message.text_uz : message.text_ru;
	// 	await sendTelegramMessage(user.chat_id, text);
	// }
	//
	// return `Сообщение отправлено ${users.length} пользователям`;

	return '';
};
