import { Request, Response, NextFunction } from 'express';
import * as orderService from './order.service';
import * as orderModel from './order.model';
import { AppError } from '../../common/errors/AppError';
import { ErrorCode } from '../../common/errors/errorCodes';
import { successResponse } from '../../common/utils/response';
import { createOrderMessage, messagePublisher } from '../../common/queues';

export const createOrderController = async (req: Request<{}, any, orderModel.NewOrder[]>, res: Response, _next: NextFunction): Promise<void> => { 
  const orderData = req.body;
  const createdOrders = await Promise.all(orderData.map((order) => orderService.createOrderService(order)));

  // publish one message per created order
  await Promise.all(createdOrders.map(async (o) => {
    await messagePublisher.publishOrderMessage(createOrderMessage('order.created', {
      orderId: String(o.id),
      userId: String(o.userId),
      items: [{
        productId: String(o.productId as any),
        quantity: (o as any).quantity || 1,
        price: Number(o.totalAmount),
      }],
      status: 'pending',
      totalAmount: Number(o.totalAmount),
    }));
  }));

  successResponse(res, createdOrders);
};

export const getOrderByIdController = async (req: Request<{ id: string }>, res: Response, next: NextFunction): Promise<void> => {
  const order = await orderService.getOrderByIdService(req.params.id);
  if(!order) {
    return next(new AppError(ErrorCode.ORDER_NOT_FOUND, 'Order not found'));
  }
  successResponse(res, order);
};

export const updateOrderController = async (req: Request<{ id: string }, any, orderModel.OrderUpdate>, res: Response, next: NextFunction): Promise<void> => {
  if(!(await orderService.getOrderByIdService(req.params.id))) {
    return next(new AppError(ErrorCode.ORDER_NOT_FOUND, 'Order not found'));
  }
  const order = await orderService.updateOrderService({ ...req.body, id: Number(req.params.id) });
  successResponse(res, order);
};

export const deleteOrderController = async (req: Request<{ id: string }>, res: Response, next: NextFunction): Promise<void> => {
  if(!(await orderService.getOrderByIdService(req.params.id))) {
    return next(new AppError(ErrorCode.ORDER_NOT_FOUND, 'Order not found'));
  }
  await orderService.deleteOrderService(req.params.id);
  successResponse(res, { message: 'Order deleted successfully' });
};

export const getAllOrdersController = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  const orders = await orderService.getAllOrdersService();
  if(orders.length === 0) {
    return next(new AppError(ErrorCode.ORDER_NOT_FOUND, 'No orders found'));
  }
  successResponse(res, orders);
}

export const getOrderItemsByOrderIdController = async (req: Request<{ orderId: string }>, res: Response, next: NextFunction): Promise<void> => {
  const orderItems = await orderService.getOrderItemsByOrderIdService(req.params.orderId);
  if(orderItems.length === 0) {
    return next(new AppError(ErrorCode.ORDER_NOT_FOUND, 'No order items found'));
  }
  successResponse(res, orderItems);
};

export const createOrderItemController = async (req: Request<{}, any, orderModel.NewOrderItem>, res: Response, _next: NextFunction): Promise<void> => {
  const orderItem = await orderService.createOrderItemService(req.body);
  successResponse(res, orderItem);
};

export const updateOrderItemController = async (req: Request<{ id: string }, any, orderModel.OrderItemUpdate>, res: Response, next: NextFunction): Promise<void> => {
  if(!(await orderService.getOrderItemsByOrderIdService(req.params.id))) {
    return next(new AppError(ErrorCode.ORDER_NOT_FOUND, 'Order item not found'));
  }
  const orderItem = await orderService.updateOrderItemService({ ...req.body, id: Number(req.params.id) });
  successResponse(res, orderItem);
};

