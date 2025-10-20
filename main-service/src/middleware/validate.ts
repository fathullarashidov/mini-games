import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { NextFunction, Request, Response } from 'express';
import { ClassConstructor } from 'class-transformer/types/interfaces';

export function validateBodyDto<T extends object>(
	dtoClass: ClassConstructor<T>
) {
	return async (
		req: Request,
		res: Response,
		next: NextFunction
	): Promise<void> => {
		const dtoObject = plainToInstance(dtoClass, req.body);
		const errors = await validate(dtoObject); // Теперь ошибки нет

		if (errors.length > 0) {
			res.status(400).json({
				message: 'Ошибка валидации',
				errors: errors.map(e => ({
					property: e.property,
					constraints: e.constraints
				}))
			});
			return;
		}

		req.body = dtoObject;
		next();
	};
}
