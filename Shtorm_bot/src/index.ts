import TelegramBot from 'node-telegram-bot-api';
import { TELEGRAM_BOT_TOKEN } from './envConfig';
import axios from 'axios';

const bot = new TelegramBot(TELEGRAM_BOT_TOKEN, { polling: true });

// Хранилище данных пользователей
interface IUser {
	chat_id: number;
	language?: string;
	login: string | null;
	phoneNumber: string | null;
	promo_accepted: boolean | null;
	state:
		| 'awaiting_phone'
		| 'awaiting_nickname'
		| 'registered'
		| 'choosing_language'
		| null;
	ref: string;
	lastMessageId?: number;
	lastKeyboardMessageId?: number;
}

const users: { [chatId: number]: IUser } = {};

const registerUser = async (user: IUser) => {
	if (!user) {
		console.error('Пользователь не найден');
		return;
	}

	const payload = {
		chat_id: user.chat_id,
		language: user.language || 'ru',
		username: user.login || '',
		phone: user.phoneNumber ? Number(user.phoneNumber.replace('+', '')) : null,
		promo_accepted: user.promo_accepted || false,
		ref: user.ref || null
	};

	console.log(payload);

	try {
		const response = await axios.post(
			'https://api.totaligram.xyz/users',
			payload,
			{
				headers: {
					'Content-Type': 'application/json'
				}
			}
		);
		console.log('Пользователь успешно зарегистрирован:', response.data);
		return true;
	} catch (error) {
		console.error('Ошибка при регистрации пользователя:', error);
		return false;
	}
};

const checkUserId = async (chat_id: string): Promise<any> => {
	try {
		const response = await axios.get('https://api.totaligram.xyz/users', {
			params: { chat_id }
		});
		return response.data?.chat_id ? response : null;
	} catch (error) {
		console.error('Ошибка при проверке пользователя:', error);
		return null;
	}
};

const checkUserName = async (username: string): Promise<any> => {
	try {
		const response = await axios.get('https://api.totaligram.xyz/users', {
			params: { username }
		});
		return response.data?.username ? response : null;
	} catch (error) {
		console.error('Ошибка при проверке никнейма:', error);
		return null;
	}
};

const removeKeyboard = async (chatId: number, messageId?: number) => {
	if (messageId) {
		try {
			await bot.editMessageReplyMarkup(
				{ inline_keyboard: [] },
				{ chat_id: chatId, message_id: messageId }
			);
		} catch (error) {
			console.error('Ошибка при удалении клавиатуры:', error);
		}
	}
};

const removeReplyKeyboard = async (chatId: number, text: string) => {
	await bot.sendMessage(chatId, text, {
		reply_markup: {
			remove_keyboard: true
		}
	});
};

bot.on('message', async (msg: TelegramBot.Message) => {
	const chatId = msg.chat.id;
	const text = msg.text || '';

	if (!users[chatId]) {
		users[chatId] = {
			chat_id: chatId,
			language: msg.from?.language_code,
			phoneNumber: null,
			login: null,
			promo_accepted: null,
			state: null,
			ref: ''
		};
	}

	const user = users[chatId];

	// Удаляем предыдущую inline-клавиатуру
	if (user.lastMessageId) {
		await removeKeyboard(chatId, user.lastMessageId);
	}

	// Удаляем reply-клавиатуру после использования
	if ((text === '⏭️ Пропустить' || msg.contact) && user.lastKeyboardMessageId) {
		await removeKeyboard(chatId, user.lastKeyboardMessageId);
		user.lastKeyboardMessageId = undefined;
	}

	// === /start ===
	if (text.startsWith('/start')) {
		const isRegistered = await checkUserId(String(chatId));
		user.state = null;

		const startParams = text.split(' ');
		if (startParams.length > 1 && startParams[1].startsWith('u')) {
			const refId = startParams[1].substring(1); // убираем "u"
			if (refId !== chatId.toString()) {
				user.ref = refId;
				console.log(
					`Пользователь ${chatId} пришёл по реферальной ссылке от ${refId}`
				);
			}
		}

		if (isRegistered) {
			const message = await bot.sendMessage(
				chatId,
				'Вы уже зарегистрированы. Перейдите в игру:',
				{
					parse_mode: 'HTML',
					reply_markup: {
						inline_keyboard: [
							[
								{
									text: '🔗 Перейти в игру',
									web_app: { url: `https://totaligram.xyz` }
								}
							]
						]
					}
				}
			);
			user.lastMessageId = message.message_id;
		} else {
			const message = await bot.sendMessage(
				chatId,
				'Пожалуйста, выберите язык / Iltimos, tilni tanlang:',
				{
					reply_markup: {
						inline_keyboard: [
							[{ text: '🇷🇺 Русский', callback_data: 'LANG_RU' }],
							[{ text: '🇺🇿 O‘zbekcha', callback_data: 'LANG_UZ' }]
						]
					}
				}
			);
			user.state = 'choosing_language';
			user.lastMessageId = message.message_id;
		}
		return;
	}

	// Обработка состояния ожидания номера телефона
	if (user.state === 'awaiting_phone') {
		if (msg.contact?.phone_number) {
			const phoneNumber = msg.contact.phone_number;
			user.phoneNumber = phoneNumber;

			await removeReplyKeyboard(
				chatId,
				`Спасибо! Ваш номер телефона: ${phoneNumber}`
			);

			user.state = 'awaiting_nickname';
			const nickText = `<b>Придумай себе никнейм</b> 🧑‍🚀 …
Он будет отображаться в твоём профиле и в таблице лидеров.
Разрешены <b>латиница, цифры и подчёркивания.</b> Пример: cool_gamer123
Не переживай — <b>никнейм можно будет изменить позже</b> 😉`;
			await bot.sendMessage(chatId, nickText, { parse_mode: 'HTML' });
		} else if (text === '⏭️ Пропустить') {
			user.phoneNumber = null;

			await removeReplyKeyboard(
				chatId,
				'Вы решили не делиться своим номером телефона.'
			);

			user.state = 'awaiting_nickname';
			const nickText = `<b>Придумай себе никнейм</b> 🧑‍🚀 …
Он будет отображаться в твоём профиле и в таблице лидеров.
Разрешены <b>латиница, цифры и подчёркивания.</b> Пример: cool_gamer123
Не переживай — <b>никнейм можно будет изменить позже</b> 😉`;
			await bot.sendMessage(chatId, nickText, { parse_mode: 'HTML' });
		} else if (!msg.contact && text !== '⏭️ Пропустить') {
			const message = await bot.sendMessage(
				chatId,
				'Пожалуйста, поделитесь своим номером телефона или нажмите «⏭️ Пропустить».',
				{
					reply_markup: {
						keyboard: [
							[
								{
									text: '📱 Поделиться номером',
									request_contact: true
								},
								{
									text: '⏭️ Пропустить'
								}
							]
						],
						resize_keyboard: true,
						one_time_keyboard: true
					}
				}
			);
			user.lastKeyboardMessageId = message.message_id;
		}
		return;
	}

	// Обработка состояния ожидания никнейма
	if (user.state === 'awaiting_nickname') {
		const nickname = text.trim();
		const nicknameRegex = /^[a-zA-Z0-9_]{3,}$/;

		if (!nicknameRegex.test(nickname)) {
			await bot.sendMessage(
				chatId,
				'Пожалуйста, введите корректный никнейм, используя только латиницу, цифры и подчёркивания. Минимум 3 символа.'
			);
			return;
		}

		try {
			const existingUser = await checkUserName(nickname);

			if (existingUser) {
				await bot.sendMessage(
					chatId,
					`К сожалению, никнейм <b>${nickname}</b> уже занят. Пожалуйста, придумайте другой.`,
					{ parse_mode: 'HTML' }
				);
				return;
			}

			user.login = nickname;
			const registrationSuccess = await registerUser(user);

			if (!registrationSuccess) {
				throw new Error('Ошибка регистрации');
			}

			user.state = 'registered';
			await bot.sendMessage(
				chatId,
				`Отлично! Никнейм <b>${nickname}</b> успешно зарегистрирован. Добро пожаловать в игру! 🎮`,
				{ parse_mode: 'HTML' }
			);

			const welcomeMessage = `🚀 Всё готово!
Добро пожаловать в игру, <b>${user.login}</b>!

Ты можешь начать играть прямо сейчас, зарабатывать баллы и попасть в топ игроков недели 💰

Выбирай мини-игру и в бой! 🎮`;

			const message = await bot.sendMessage(chatId, welcomeMessage, {
				parse_mode: 'HTML',
				reply_markup: {
					inline_keyboard: [
						[
							{
								text: '🔗 Перейти в игру',
								web_app: { url: `https://totaligram.xyz` }
							}
						]
					]
				}
			});
			user.lastMessageId = message.message_id;
		} catch (error) {
			console.error('Ошибка при регистрации:', error);
			await bot.sendMessage(
				chatId,
				'Произошла ошибка при регистрации. Пожалуйста, попробуйте еще раз.'
			);
		}
		return;
	}

	// Обработка сообщений после регистрации
	if (user.state === 'registered') {
		await bot.sendMessage(
			chatId,
			'Вы уже зарегистрированы. Используйте команды меню для дальнейших действий.'
		);
		return;
	}
});

bot.on('callback_query', async query => {
	const chatId = query.message?.chat.id;
	const data = query.data;
	const messageId = query.message?.message_id;

	if (!chatId) return;

	await bot.answerCallbackQuery(query.id).catch(console.error);

	const user = users[chatId] || {
		chat_id: chatId,
		language: query.from.language_code,
		phoneNumber: null,
		login: null,
		promo_accepted: null,
		state: null,
		ref: ''
	};

	if (messageId) {
		await removeKeyboard(chatId, messageId);
	}

	if (data === 'LANG_RU' || data === 'LANG_UZ') {
		user.language = data === 'LANG_RU' ? 'ru' : 'uz';
		user.state = 'awaiting_phone';

		const msgSent = await bot.sendMessage(
			chatId,
			'Пожалуйста, поделитесь своим номером телефона:',
			{
				reply_markup: {
					keyboard: [
						[
							{ text: '📱 Поделиться номером', request_contact: true },
							{ text: '⏭️ Пропустить' }
						]
					],
					resize_keyboard: true,
					one_time_keyboard: true
				}
			}
		);
		user.lastKeyboardMessageId = msgSent.message_id;
		return;
	}

	if (data === 'CONTINUE_GAME') {
		user.state = 'awaiting_phone';
		const message = await bot.sendMessage(
			chatId,
			'Пожалуйста, поделитесь своим номером телефона:',
			{
				reply_markup: {
					keyboard: [
						[
							{
								text: '📱 Поделиться номером',
								request_contact: true
							},
							{
								text: '⏭️ Пропустить'
							}
						]
					],
					resize_keyboard: true,
					one_time_keyboard: true
				}
			}
		);
		user.lastKeyboardMessageId = message.message_id;
	}
});
