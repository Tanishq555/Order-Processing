// payment.controller.ts

import { Request, Response, NextFunction } from 'express';
import { initiatePaymentService, getPaymentByIdService, getPaymentByOrderIdService, updatePaymentService } from './payment.service';
import { NewPayment, PaymentUpdate } from './payment.model';
import { AppError } from '../../common/errors/AppError';
import { ErrorCode } from '../../common/errors/errorCodes';
import { successResponse } from '../../common/utils/response';

export const initiatePaymentController = async (req: Request<{}, any, NewPayment>, res: Response, _next: NextFunction): Promise<void> => {     
  const payment = await initiatePaymentService(req.body);
  successResponse(res, payment);
};

export const getPaymentByIdController = async (req: Request<{ id: string }>, res: Response, next: NextFunction): Promise<void> => {
  const payment = await getPaymentByIdService(req.params.id);
  if(!payment) {
    return next(new AppError(ErrorCode.PAYMENT_NOT_FOUND, 'Payment not found'));
  }
  successResponse(res, payment);
};

export const getPaymentByOrderIdController = async (req: Request<{ orderId: string }>, res: Response, next: NextFunction): Promise<void> => {
  const payment = await getPaymentByOrderIdService(req.params.orderId);
  if(!payment) {
    return next(new AppError(ErrorCode.PAYMENT_NOT_FOUND, 'Payment not found'));
  }
  successResponse(res, payment);
};

export const updatePaymentController = async (req: Request<{ id: string }, any, PaymentUpdate>, res: Response, next: NextFunction): Promise<void> => {
  if(!(await getPaymentByIdService(req.params.id))) {
    return next(new AppError(ErrorCode.PAYMENT_NOT_FOUND, 'Payment not found'));
  }
  const payment = await updatePaymentService({ ...req.body, id: Number(req.params.id) });
  successResponse(res, payment);
};