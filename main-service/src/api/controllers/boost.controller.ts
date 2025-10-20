import { Request, Response } from 'express';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { BuyBoostDto } from '@/api/dto/boost.dto';
import { buyBoost } from '@/api/services/boost.service';

export const buyBoostHandler = async (
	req: Request,
	res: Response
): Promise<any> => {
	const dto = plainToInstance(BuyBoostDto, req.body);
	const errors = await validate(dto);

	if (errors.length > 0) {
		return res.status(400).json({ message: 'Ошибка валидации', errors });
	}

	try {
		await buyBoost(dto.user_id, dto.boostAmount);
		return res.status(200).json({ message: 'Бусты успешно куплены' });
	} catch (error: any) {
		return res.status(400).json({ message: error.message });
	}
};
