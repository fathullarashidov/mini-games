import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateWalletOperationDto {
	@IsNumber()
	@IsNotEmpty()
	user_id!: number;

	@IsString()
	@IsNotEmpty()
	type!: 'withdraw' | 'deposit' | 'set';

	@IsString()
	@IsOptional()
	withdraw_type?: 'card' | 'phone';

	@IsString()
	@IsNotEmpty()
	comment!: string;

	@IsString()
	@IsNotEmpty()
	amount!: string;
}

export class GetUserWalletHistoryDto {
	@IsNumber()
	@IsNotEmpty()
	user_id!: number;

	@IsNumber()
	limit?: number;
}
