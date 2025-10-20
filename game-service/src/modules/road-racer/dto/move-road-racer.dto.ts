import { IsIn, IsUUID } from 'class-validator';

export class MoveDto {
  @IsUUID()
  session_id: string;

  @IsIn(['left', 'right'])
  direction: 'left' | 'right';
}
