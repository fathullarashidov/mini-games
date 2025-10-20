import { Router } from 'express';
import * as configController from '@/api/controllers/config.controller';
import { validateBodyDto } from '@/middleware/validate';
import { CreateConfigDto, UpdateConfigDto } from '@/api/dto/config.dto';

const router = Router();

router.get('/', configController.getConfigs);
router.post(
	'/',
	validateBodyDto(CreateConfigDto),
	configController.createConfig
);
router.put(
	'/',
	validateBodyDto(UpdateConfigDto),
	configController.updateConfigValue
);

export default router;

export { router as configRouter };
