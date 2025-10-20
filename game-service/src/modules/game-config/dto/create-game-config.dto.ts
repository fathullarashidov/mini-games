import { IsInt, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateGameConfigDto {
  @ApiProperty({
    example: 'max_games',
    description: 'Название параметра конфигурации',
  })
  @IsString()
  name: string;

  @ApiProperty({ example: 10, description: 'Значение параметра' })
  @IsInt()
  value: number;
}
