import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { Type } from 'class-transformer';

export class GetConfigsDto {
	@IsOptional()
	@Type(() => Number)
	@IsNumber()
	id?: number;

	@IsOptional()
	@IsString()
	name?: string;

	@IsOptional()
	@Type(() => Number)
	@IsNumber()
	limit?: number;
}

export class CreateConfigDto {
	@IsString()
	@IsNotEmpty()
	name!: string;

	@IsNumber()
	@IsNotEmpty()
	value!: number;
}

export class UpdateConfigDto {
	@IsNumber()
	@IsOptional()
	id?: number;

	@IsString()
	@IsOptional()
	name?: string;

	@IsNumber()
	@IsNotEmpty()
	value!: number;
}
