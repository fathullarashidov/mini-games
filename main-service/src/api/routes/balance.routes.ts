import { Router } from 'express';
import * as balanceLogController from '@/api/controllers/balance.controller';
import { validateBodyDto } from '@/middleware/validate';
import { CreateBalanceOperationDto } from '@/api/dto/balance.dto';

const router = Router();

router.get('/history', balanceLogController.getUserBalanceHistory);
router.post(
	'/operation',
	validateBodyDto(CreateBalanceOperationDto),
	balanceLogController.createBalanceOperation
);

export { router as balanceRouter };
