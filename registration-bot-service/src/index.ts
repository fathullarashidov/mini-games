import TelegramBot from 'node-telegram-bot-api';
import i18n, { initI18n } from './locales/i18n';
import { checkUserId, checkUserName, registerUser } from './api';
import { IUser } from './types';
import { dotenvConfig } from './dotenv';

const bot = new TelegramBot(dotenvConfig.botToken, { polling: true });

// Хранилище данных пользователей
const users: { [chatId: number]: IUser } = {};

const removeKeyboard = async (chatId: number, messageId?: number) => {
	if (!messageId) return;

	try {
		await bot.editMessageReplyMarkup(
			{ inline_keyboard: [] },
			{ chat_id: chatId, message_id: messageId }
		);
	} catch (error: any) {
		const desc = error.response?.body?.description || '';
		if (
			desc.includes("message can't be edited") ||
			desc.includes('message is not modified')
		) {
			// Эти ошибки можно безопасно игнорировать
			console.warn(`[Telegram WARN] Игнорируем: ${desc}`);
		} else {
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

(async () => {
	await initI18n();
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
		if (
			(text === i18n.t('button.continue', { lng: user.language }) ||
				msg.contact) &&
			user.lastKeyboardMessageId
		) {
			await removeKeyboard(chatId, user.lastKeyboardMessageId);
			user.lastKeyboardMessageId = undefined;
		}

		// === /start ===
		if (text.startsWith('/start')) {
			const isRegistered = await checkUserId(String(chatId));
			user.state = null;

			const startParams = text.split(' ');
			if (startParams.length > 1) {
				const refId = startParams[1];
				if (refId !== chatId.toString()) {
					user.ref = refId;
				}
			}

			if (isRegistered) {
				const message = await bot.sendMessage(
					chatId,
					i18n.t('start.already_registered', { lng: user.language }),
					{
						parse_mode: 'HTML',
						reply_markup: {
							inline_keyboard: [
								[
									{
										text: i18n.t('button.start_game', { lng: user.language }),
										web_app: { url: dotenvConfig.clientUrl }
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
		const keyboardButtons = [
			[
				{
					text: i18n.t('button.share_phone', { lng: user.language }),
					request_contact: true
				}
			]
		];

		// Обработка состояния ожидания номера телефона
		if (user.state === 'awaiting_phone') {
			if (msg.contact?.phone_number) {
				const phoneNumber = msg.contact.phone_number;
				user.phoneNumber = phoneNumber;

				await removeReplyKeyboard(
					chatId,
					i18n.t('registration.phone_success', {
						lng: user.language,
						phone: user.phoneNumber
					})
				);

				user.state = 'awaiting_nickname';
				const nickText = i18n.t('registration.enter_nickname', {
					lng: user.language
				});

				await bot.sendMessage(chatId, nickText, { parse_mode: 'HTML' });
			} else if (
				!msg.contact &&
				text !==
					i18n.t('button.continue', {
						lng: user.language
					})
			) {
				const message = await bot.sendMessage(
					chatId,
					i18n.t('registration.enter_phone', {
						lng: user.language
					}),
					{
						reply_markup: {
							keyboard: keyboardButtons,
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
					i18n.t('error.nickname_validation', {
						lng: user.language
					})
				);
				return;
			}

			try {
				const existingUser = await checkUserName(nickname);

				if (existingUser) {
					await bot.sendMessage(
						chatId,
						i18n.t('error.nickname_taken', {
							lng: user.language,
							nickname
						}),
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
					i18n.t('registration.nickname_success', {
						lng: user.language,
						nickname
					}),
					{ parse_mode: 'HTML' }
				);

				const welcomeMessage = i18n.t('registration.success', {
					lng: user.language,
					nickname: user.login
				});

				const message = await bot.sendMessage(chatId, welcomeMessage, {
					parse_mode: 'HTML',
					reply_markup: {
						inline_keyboard: [
							[
								{
									text: i18n.t('button.start_game', {
										lng: user.language
									}),
									web_app: { url: dotenvConfig.clientUrl }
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
					i18n.t('error.registration', {
						lng: user.language
					})
				);
			}
			return;
		}

		// Обработка сообщений после регистрации
		if (user.state === 'registered') {
			await bot.sendMessage(
				chatId,
				i18n.t('error.already_registered', {
					lng: user.language
				})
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
		const keyboardButtons = [
			[
				{
					text: i18n.t('button.share_phone', {
						lng: user.language
					}),
					request_contact: true
				}
			]
		];

		if (data === 'LANG_RU' || data === 'LANG_UZ') {
			user.language = data === 'LANG_RU' ? 'ru' : 'uz';
			user.state = 'awaiting_phone';

			const msgSent = await bot.sendMessage(
				chatId,
				user.language === 'uz'
					? 'Iltimos, telefon raqamingizni ulashing:'
					: 'Пожалуйста, поделитесь своим номером телефона:',
				{
					reply_markup: {
						keyboard: keyboardButtons,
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
				user.language === 'uz'
					? 'Iltimos, telefon raqamingizni ulashing:'
					: 'Пожалуйста, поделитесь своим номером телефона:',
				{
					reply_markup: {
						keyboard: keyboardButtons,
						resize_keyboard: true,
						one_time_keyboard: true
					}
				}
			);
			user.lastKeyboardMessageId = message.message_id;
		}
	});
})();
