import { Request, Response, NextFunction } from 'express';
import { getAllUsersService, createUserService, updateUserService, deleteUserService, getUserByIdService } from './users.service';
import { NewUser, UserUpdate } from './users.model';
import { AppError } from '../../common/errors/AppError';
import { ErrorCode } from '../../common/errors/errorCodes';
import { successResponse } from '../../common/utils/response';

export const getAllUsersController = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  const users = await getAllUsersService();
  successResponse(res, users);
};

export const createUserController = async (req: Request<{}, any, NewUser>, res: Response, next: NextFunction): Promise<void> => {
  // check if user already exists
  const user = await getUserByIdService(req.body.email);
  if (user) {
    return next(new AppError(ErrorCode.USER_ALREADY_EXISTS, 'User already exists'));
  }
  const created = await createUserService(req.body);
  successResponse(res, created);
};

export const updateUserController = async (req: Request<{ id: string }, any, UserUpdate>, res: Response, next: NextFunction): Promise<void> => {
  const updated = await updateUserService({ ...req.body, id: Number(req.params.id) });
  successResponse(res, updated);
};  

export const deleteUserController = async (req: Request<{ id: string }>, res: Response, next: NextFunction): Promise<void> => {
  await deleteUserService(Number(req.params.id));
  successResponse(res, { message: 'User deleted successfully' });
};

export const getUserByIdController = async (req: Request<{ id: string }>, res: Response, next: NextFunction): Promise<void> => {
  const user = await getUserByIdService(req.params.id);
  successResponse(res, user);
};