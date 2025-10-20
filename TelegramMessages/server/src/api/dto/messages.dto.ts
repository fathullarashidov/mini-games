import { IsNumber, IsObject, IsOptional, IsString } from 'class-validator';

export class CreateMessageDto {
	@IsString()
	name!: string;

	@IsString()
	text_ru!: string;

	@IsString()
	text_uz!: string;

	@IsOptional()
	@IsString()
	comment?: string;
}

export class SendMessageDto {
	@IsNumber()
	message_id!: number;

	@IsOptional()
	@IsObject()
	filter?: {
		id?: number;
		chat_id?: number;
		language?: 'ru' | 'uz';
		username?: string;

		promo_accepted?: boolean;
		ref?: string;
		phone?: bigint;

		boosts?: number;
		balance?: bigint;
		wallet?: bigint;
	};
}
