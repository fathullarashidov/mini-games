import { IsInt, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateGameDto {
  @ApiProperty({ example: 0 })
  @IsNotEmpty()
  @IsInt()
  user_id: number;
}
