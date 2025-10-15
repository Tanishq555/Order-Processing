import { Router } from 'express';
import { initiatePaymentController, getPaymentByIdController, getPaymentByOrderIdController, updatePaymentController } from './payment.controller';
import { asyncHandler } from '../../common/utils/asyncHandler';

const router = Router();
router.post('/', asyncHandler(initiatePaymentController));
router.get('/:id', asyncHandler(getPaymentByIdController));
router.get('/order/:orderId', asyncHandler(getPaymentByOrderIdController));
router.put('/:id', asyncHandler(updatePaymentController));

export default router;