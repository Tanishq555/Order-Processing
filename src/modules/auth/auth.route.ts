
import { Router } from 'express';
import { registerUserController, loginUserController } from './auth.controller';
import { asyncHandler } from '../../common/utils/asyncHandler';

const router = Router();
router.post('/register', asyncHandler(registerUserController));
router.post('/login', asyncHandler(loginUserController));

export default router;  