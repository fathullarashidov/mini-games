import { IsInt, IsOptional, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateGameConfigDto {
  @ApiPropertyOptional({
    example: 'max_games',
    description: 'Название параметра конфигурации',
  })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({ example: 20, description: 'Новое значение параметра' })
  @IsOptional()
  @IsInt()
  value?: number;
}
