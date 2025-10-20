import { IsNotEmpty, IsString } from 'class-validator';

export class CreateGameDto {
	@IsString()
	@IsNotEmpty()
	name!: string;

	@IsString()
	@IsNotEmpty()
	description!: string;

	@IsString()
	is_active?: boolean;
}
