import { IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateMarketingDto {
	@IsString()
	@IsNotEmpty()
	name!: string;

	@IsString()
	@IsNotEmpty()
	description!: string;

	@IsString()
	@IsNotEmpty()
	startingDate!: Date;

	@IsString()
	@IsNotEmpty()
	endingDate!: Date;
}

export class UpdateMarketingDto {
	@IsInt()
	@IsOptional()
	id?: number;

	@IsString()
	@IsOptional()
	name?: string;

	@IsString()
	@IsNotEmpty()
	startingDate!: Date;

	@IsString()
	@IsNotEmpty()
	endingDate!: Date;
}
