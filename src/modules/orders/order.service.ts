import * as orderModel from './order.model';
import * as orderRepository from './order.repository';
import * as orderConsumer from './order.consumer';

export const createOrderService = async (order: orderModel.NewOrder): Promise<orderModel.Order> => {
  const newOrder = await orderRepository.createOrder(order);
  await orderConsumer.createOrderConsumer(newOrder as orderModel.Order);
  return newOrder;
};

export const getOrderByIdService = async (id: string): Promise<orderModel.Order> => {
  return orderRepository.getOrderById(id);
};

export const updateOrderService = async (order: orderModel.OrderUpdate): Promise<orderModel.Order> => {
  return orderRepository.updateOrder(order);
};

export const deleteOrderService = async (id: string): Promise<void> => {
  return orderRepository.deleteOrder(id);
};

export const getAllOrdersService = async (): Promise<orderModel.Order[]> => {
  return orderRepository.getAllOrders();
};

export const getOrderItemsByOrderIdService = async (orderId: string): Promise<orderModel.OrderItem[]> => {
  return orderRepository.getOrderItemsByOrderId(orderId);
};

export const createOrderItemService = async (orderItem: orderModel.NewOrderItem): Promise<orderModel.OrderItem> => {
  return orderRepository.createOrderItem(orderItem);
};

export const updateOrderItemService = async (orderItem: orderModel.OrderItemUpdate): Promise<orderModel.OrderItem> => {
  return orderRepository.updateOrderItem(orderItem);
};

