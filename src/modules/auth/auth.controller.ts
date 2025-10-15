// use JWT to register and login user
import { Request, Response, NextFunction } from 'express';
import { createUserService, getUserByIdService } from '../users/users.service';
import { User } from '../users/users.model';
import { JWT_SECRET } from '../../config/constants';
import jwt from 'jsonwebtoken';
import { AppError } from '../../common/errors/AppError';
import { ErrorCode } from '../../common/errors/errorCodes';
import bcrypt from 'bcryptjs';
import { successResponse } from '../../common/utils/response';


export const registerUserController = async (req: Request<{}, any, User>, res: Response, next: NextFunction): Promise<void> => {
  if (!await checkIfUserExists(req.body.email)) {
    return next(new AppError(ErrorCode.USER_ALREADY_EXISTS, 'User already exists'));
  }

  req.body.password_hash = await hashPassword(req.body.password_hash);
  const registered = await createUserService(req.body);
  const token = jwt.sign({ id: registered.id }, JWT_SECRET as string, { expiresIn: '1hr' });
  successResponse(res, { token });
};

export const loginUserController = async (req: Request<{}, any, User>, res: Response, next: NextFunction): Promise<void> => {  
  const user = await getUserByIdService(req.body.email);
  if (!user) {
    return next(new AppError(ErrorCode.USER_NOT_FOUND, 'User not found'));
  }
  
  const isPasswordCorrect = await bcrypt.compare(req.body.password_hash, user.password_hash);
  if (!isPasswordCorrect) {
    return next(new AppError(ErrorCode.INVALID_CREDENTIALS, 'Invalid password'));
  }
  const token = jwt.sign({ id: user.id }, JWT_SECRET as string, { expiresIn: '1hr' });
  successResponse(res, { token });
};

const checkIfUserExists = async (email: string): Promise<boolean> => {
  const user = await getUserByIdService(email);
  return user !== null;
};

const hashPassword = async (password: string): Promise<string> => {
  return await bcrypt.hash(password, 10);
};