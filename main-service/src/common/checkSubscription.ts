import axios from 'axios';

const API_URL =
	process.env.API_URL || 'http:localhost:4000/checker-bot-service';

console.log('API_URL', API_URL);

export async function checkSubscription(user_chat_id: number) {
	try {
		const response = await axios.get(API_URL, {
			params: {
				user_chat_id
			}
		});
		return response.data;
	} catch (error) {
		throw error;
	}
}
