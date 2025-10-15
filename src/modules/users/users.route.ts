import { Router } from 'express';
import { getAllUsersController, createUserController, updateUserController, deleteUserController, getUserByIdController } from './users.controller';
import { asyncHandler } from '../../common/utils/asyncHandler';
const router = Router();

router.get('/:id', asyncHandler(getUserByIdController));
router.get('/', asyncHandler(getAllUsersController));
router.post('/', asyncHandler(createUserController));
router.put('/:id', asyncHandler(updateUserController));
router.delete('/:id', asyncHandler(deleteUserController));

export default router;