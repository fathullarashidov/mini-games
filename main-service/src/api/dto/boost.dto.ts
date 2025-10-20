import { IsInt, Min } from 'class-validator';

export class BuyBoostDto {
	@IsInt()
	@Min(1)
	user_id!: number;

	@IsInt()
	@Min(1)
	boostAmount!: number;
}
