import { IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateMinesweeperGameDto {
  @ApiProperty({ example: 123, description: 'ID пользователя' })
  @IsInt()
  user_id: number;

  @ApiProperty({ example: 15, description: 'Количество мин' })
  @IsInt()
  mines: number;
}
