import { IsString } from 'class-validator';

export class CreateGameDto {
  @IsString()
  user_id: string;
}
