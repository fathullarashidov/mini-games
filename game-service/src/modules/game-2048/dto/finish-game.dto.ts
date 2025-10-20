import { IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class FinishGameDto {
  @ApiProperty({ example: '7b45cfb6-e293-4b32-b382-b45b4eaefcfa' })
  @IsUUID()
  game_id: string;
}
