import { IsNotEmpty, IsNumber, IsString, IsUrl } from 'class-validator';

export class CreateTaskDto {
	@IsString()
	@IsNotEmpty()
	name!: string;

	@IsString()
	@IsNotEmpty()
	description!: string;

	@IsString()
	@IsNotEmpty()
	reward!: bigint;

	@IsUrl()
	@IsNotEmpty()
	link!: string;
}

export class CompleteTaskDto {
	@IsString()
	@IsNotEmpty()
	task_id!: string;

	@IsNumber()
	@IsNotEmpty()
	user_id!: number;
}
