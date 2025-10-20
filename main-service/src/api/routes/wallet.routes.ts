import { Router } from 'express';
import * as walletLogController from '@/api/controllers/wallet.controller';
import { validateBodyDto } from '@/middleware/validate';
import { CreateWalletOperationDto } from '@/api/dto/wallet.dto';

const router = Router();

router.post(
	'/operation',
	validateBodyDto(CreateWalletOperationDto),
	walletLogController.createWalletOperation
);
router.get('/history', walletLogController.getUserWalletHistory);

export default router;
