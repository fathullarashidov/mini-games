import { Router } from 'express';
import * as referralController from '@/api/controllers/referral.controller';
import { validateBodyDto } from '@/middleware/validate';
import { CreateMarketingDto, UpdateMarketingDto } from '@/api/dto/referral.dto';

const router = Router();

router.get('/', referralController.getReferralLogs);

router.get('/marketing', referralController.getMarketingReferral);
router.post(
	'/marketing',
	validateBodyDto(CreateMarketingDto),
	referralController.createMarketingReferral
);
router.put(
	'/marketing',
	validateBodyDto(UpdateMarketingDto),
	referralController.updateMarketingReferral
);
router.delete('/marketing', referralController.deleteMarketingReferral);

export { router as referralRouter };
