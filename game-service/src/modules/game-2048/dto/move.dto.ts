import { IsIn, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class MoveDto {
  @ApiProperty({ example: '7b45cfb6-e293-4b32-b382-b45b4eaefcfa' })
  @IsString()
  game_id: string;

  @ApiProperty({ example: 'left', enum: ['left', 'right', 'up', 'down'] })
  @IsIn(['up', 'down', 'left', 'right'])
  direction: 'up' | 'down' | 'left' | 'right';
}
