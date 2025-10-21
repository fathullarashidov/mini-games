import axios from 'axios';
import { IUser } from './types';
import { dotenvConfig } from './dotenv';

export const registerUser = async (user: IUser) => {
	if (!user) {
		console.error('Пользователь не найден');
		return;
	}

	const payload = {
		chat_id: user.chat_id.toString(),
		language: user.language || 'ru',
		username: user.login || '',
		phone: user.phoneNumber
			? Number(user.phoneNumber.replace('+', '')).toString()
			: null,
		promo_accepted: user.promo_accepted || false,
		ref: user.ref || null
	};

	console.log('PAYLOAD', payload);

	try {
		const response = await axios.post(`${dotenvConfig.apiUrl}/users`, payload, {
			headers: {
				'Content-Type': 'application/json'
			}
		});
		console.log('Пользователь успешно зарегистрирован:', response.data);
		return true;
	} catch (error) {
		console.error('Ошибка при регистрации пользователя:', error);
		return false;
	}
};

export const checkUserId = async (chat_id: string): Promise<any> => {
	try {
		const response = await axios.get(`${dotenvConfig.apiUrl}/users`, {
			params: { chat_id }
		});
		return response.data?.chat_id ? response : null;
	} catch (error) {
		console.error('Ошибка при проверке пользователя:', error);
		return null;
	}
};

export const checkUserName = async (username: string): Promise<any> => {
	try {
		const response = await axios.get(`${dotenvConfig.apiUrl}/users`, {
			params: { username }
		});
		return response.data?.username ? response : null;
	} catch (error) {
		console.error('Ошибка при проверке никнейма:', error);
		return null;
	}
};
