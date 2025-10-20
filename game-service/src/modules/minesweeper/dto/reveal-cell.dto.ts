import { IsInt, IsUUID, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RevealCellDto {
  @ApiProperty({ example: 'uuid-игры', description: 'ID игры' })
  @IsUUID()
  game_id: string;

  @ApiProperty({ example: 2, description: 'Строка (row)' })
  @IsInt()
  @Min(0)
  row: number;

  @ApiProperty({ example: 3, description: 'Столбец (column)' })
  @IsInt()
  @Min(0)
  column: number;
}
