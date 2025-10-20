import { IsInt, IsNotEmpty, IsString } from 'class-validator';

export class CreateAdminDto {
	@IsString()
	@IsNotEmpty()
	username!: string;

	@IsString()
	@IsNotEmpty()
	password!: string;
}

export class UpdateAdminDto {
	@IsInt()
	@IsNotEmpty()
	id!: number;

	@IsString()
	username?: string;

	@IsString()
	password?: string;
}

export class GetAdminsDto {
	@IsInt()
	id?: number;

	@IsString()
	username?: string;

	@IsInt()
	limit?: number;
}
