import { IsIn, IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { Type } from 'class-transformer';

export class StartNewGameDto {
	@IsNumber()
	@IsNotEmpty()
	user_id!: number;
}

export class MoveDto {
	@IsString()
	game_id!: string;

	@IsIn(['up', 'down', 'left', 'right'])
	direction!: 'up' | 'down' | 'left' | 'right';
}

export class FinishGameDto {
	@Type(() => String)
	@IsString()
	game_id!: string;
}
