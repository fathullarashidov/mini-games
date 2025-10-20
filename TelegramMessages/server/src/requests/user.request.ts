import axios from 'axios';
import { envConfig } from '@/config/env';

export const getUsers = async (filter: {
	language?: 'ru' | 'uz';
	promo_accepted?: boolean;
	ref?: string;
}) => {
	const { data } = await axios.post(`${envConfig.mainApiUrl}/users`, filter);
	return data.users;
};
