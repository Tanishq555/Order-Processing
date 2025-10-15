import { Router } from 'express';
import * as orderController from './order.controller';
import { asyncHandler } from '../../common/utils/asyncHandler';

const router = Router();
router.post('/', asyncHandler(orderController.createOrderController));
router.get('/:id', asyncHandler(orderController.getOrderByIdController));
router.put('/:id', asyncHandler(orderController.updateOrderController));
router.delete('/:id', asyncHandler(orderController.deleteOrderController));
router.get('/', asyncHandler(orderController.getAllOrdersController));
router.get('/:orderId/items', asyncHandler(orderController.getOrderItemsByOrderIdController));
router.post('/:orderId/items', asyncHandler(orderController.createOrderItemController));
router.put('/:orderId/items/:id', asyncHandler(orderController.updateOrderItemController));

export default router;