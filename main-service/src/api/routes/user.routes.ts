import { Router } from 'express';
import * as userController from '@/api/controllers/user.controller';
import { validateBodyDto } from '@/middleware/validate';
import { CreateUserDto } from '@/api/dto/user.dto';

const router = Router();

router.get('/', userController.getUsers);
router.post(
	'/',
	validateBodyDto(CreateUserDto),
	userController.referralRegistration
);

export { router as userRouter };
