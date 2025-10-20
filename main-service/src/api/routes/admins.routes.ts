import { Router } from 'express';
import { validateBodyDto } from '@/middleware/validate';
import { CreateAdminDto, UpdateAdminDto } from '@/api/dto/admins.dto';
import * as adminController from '@/api/controllers/admin.controller';

const router = Router();

router.get('/', adminController.getAdmins);
router.post('/', validateBodyDto(CreateAdminDto), adminController.createAdmin);
router.put('/', validateBodyDto(UpdateAdminDto), adminController.updateAdmin);
router.delete('/', adminController.deleteAdmin);

router.post(
	'/login',
	validateBodyDto(CreateAdminDto),
	adminController.loginAdmin
);

export { router as adminRouter };
