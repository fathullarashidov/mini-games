import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateBalanceOperationDto {
  @IsNumber()
  @IsNotEmpty()
  user_id!: number;

  @IsString()
  @IsNotEmpty()
  transaction!: string;

  @IsString()
  @IsNotEmpty()
  transaction_comment!: string;

  @IsString()
  @IsNotEmpty()
  operation!: 'add' | 'subtract' | 'set';
}
