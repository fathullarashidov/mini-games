export interface IUser {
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
