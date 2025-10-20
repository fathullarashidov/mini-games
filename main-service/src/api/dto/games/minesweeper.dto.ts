import { IsInt, IsString, IsUUID, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateMinesweeperGameDto {
	@IsInt()
	user_id!: number;

	@IsInt()
	mines!: number;
}

export class RevealCellDto {
	@IsUUID()
	game_id!: string;

	@IsInt()
	@Min(0)
	row!: number;

	@IsInt()
	@Min(0)
	column!: number;
}

export class FinishMinesweeperGameDto {
	@Type(() => String)
	@IsString()
	game_id!: string;
}
