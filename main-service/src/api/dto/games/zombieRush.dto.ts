import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class StartNewGameDto {
	@IsNumber()
	@IsNotEmpty()
	user_id!: number;
}

export class KillZombieDto {
	@IsNumber()
	@IsNotEmpty()
	user_id!: number;

	@IsString()
	@IsNotEmpty()
	game_id!: string;

	@IsNumber()
	@IsNotEmpty()
	zombie_id!: number;
}

export class EndGameDto {
	@IsString()
	@IsNotEmpty()
	game_id!: string;

	@IsNumber()
	@IsNotEmpty()
	user_id!: number;
}
