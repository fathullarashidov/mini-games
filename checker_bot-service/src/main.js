const axios = require('axios');
const dotenv = require('dotenv');
const express = require('express');

dotenv.config();
const CHANNEL_ID = process.env.CHANNEL_ID;
const API_URL = process.env.API_URL;
const PORT = process.env.PORT;

async function getUser(user_id) {
	try {
		const response = await axios.get(`${API_URL}/getChatMember`, {
			params: {
				chat_id: CHANNEL_ID,
				user_id: user_id
			}
		});
		return response.data.result;
	} catch (error) {
		// Проверяем специфическую ошибку Telegram
		if (error.response?.data?.description?.includes('PARTICIPANT_ID_INVALID')) {
			throw new Error('USER_NOT_SUBSCRIBED');
		}

		// Перебрасываем другие ошибки
		throw error;
	}
}

const app = express();
app.use(express.json());

app.get('/checker-bot-service', async (req, res) => {
	const { user_chat_id } = req.query;

	// Валидация параметров
	if (!user_chat_id) {
		return res.status(400).json({ error: 'User ID is required' });
	}

	if (isNaN(user_chat_id)) {
		return res.status(400).json({ error: 'User ID must be a number' });
	}

	try {
		const data = await getUser(Number(user_chat_id));
		res.json(data);
	} catch (error) {
		if (error.message === 'USER_NOT_SUBSCRIBED') {
			return res
				.status(400)
				.json({ error: 'Пользователь не подписан на канал' });
		}

		// Логируем другие ошибки для отладки
		console.error('API Error:', error.response?.data || error.message);

		// Общий ответ для других ошибок
		res.status(500).json({
			error: 'Internal server error',
			details: error.response?.data || error.message
		});
	}
});

app.listen(PORT, () => {
	console.log(`Server is running on port: ${PORT}`);
});
