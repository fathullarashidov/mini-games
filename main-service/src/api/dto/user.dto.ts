import {
	IsBoolean,
	IsInt,
	IsNotEmpty,
	IsOptional,
	IsString
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateUserDto {
	@IsString()
	chat_id!: string;

	@IsString()
	@IsNotEmpty()
	language!: 'uz' | 'ru';

	@IsString()
	@IsNotEmpty()
	username!: string;

	@IsOptional()
	@IsBoolean()
	promo_accepted?: boolean;

	@IsOptional()
	@IsString()
	ref?: string;

	@IsOptional()
	@IsString()
	phone?: string;
}

export class GetUsersDto {
	@IsOptional()
	@Type(() => Number)
	@IsInt()
	id?: number;

	@IsOptional()
	@IsString({ message: 'phone должен быть строкой цифр' })
	phone?: string;

	@IsOptional()
	@IsString()
	chat_id?: string;

	@IsOptional()
	@IsString()
	username?: string;

	@IsOptional()
	@Type(() => Number)
	@IsInt()
	limit?: number;
}

export class UpdateUserBalanceDto {
	@IsInt()
	id!: number;

	@IsString()
	balance!: bigint;
}
