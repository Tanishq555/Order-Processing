// Auth middleware

import { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors/AppError';
import { ErrorCode } from '../errors/errorCodes';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../../config/constants';

declare global {
  namespace Express {
    interface Request {
      userId: string;
      token: string;
    }
  }
}

export interface DecodedToken {
  id: string;
}

export const authMiddleware = (req: Request, _res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return next(new AppError(ErrorCode.UNAUTHORIZED, 'Unauthorized'));
  }
  const decoded = jwt.verify(token, JWT_SECRET) as DecodedToken;
  req.userId = decoded.id;
  req.token = token;
  next();
};