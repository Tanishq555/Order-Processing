import { db } from '../../config/db';
import * as orderModel from './order.model';
import { eq } from 'drizzle-orm';

export const createOrder = async (order: orderModel.NewOrder): Promise<orderModel.Order> => {
  const [newOrder] = await db.insert(orderModel.orders).values(order).returning();
  return newOrder;
};

export const getOrderById = async (id: string): Promise<orderModel.Order> => {
  const order = await db.select().from(orderModel.orders).where(eq(orderModel.orders.id, Number(id))).limit(1);
  return order[0];
};

export const updateOrder = async (order: orderModel.OrderUpdate): Promise<orderModel.Order> => {
  const [updatedOrder] = await db.update(orderModel.orders).set(order).where(eq(orderModel.orders.id, order.id)).returning();
  return updatedOrder;
};

export const deleteOrder = async (id: string): Promise<void> => {
  await db.delete(orderModel.orders).where(eq(orderModel.orders.id, Number(id)));
};

export const getAllOrders = async (): Promise<orderModel.Order[]> => {
  const allOrders = await db.select().from(orderModel.orders);
  return allOrders;
};

export const getOrderItemsByOrderId = async (orderId: string): Promise<orderModel.OrderItem[]> => {
  const orderItem = await db.select().from(orderModel.orderItems).where(eq(orderModel.orderItems.orderId, Number(orderId)));
  return orderItem;
};  

export const createOrderItem = async (orderItem: orderModel.NewOrderItem): Promise<orderModel.OrderItem> => {
  const [newOrderItem] = await db.insert(orderModel.orderItems).values(orderItem).returning();
  return newOrderItem;
};

export const updateOrderItem = async (orderItem: orderModel.OrderItemUpdate): Promise<orderModel.OrderItem> => {
  const [updatedOrderItem] = await db.update(orderModel.orderItems).set(orderItem).where(eq(orderModel.orderItems.id, orderItem.id)).returning();
  return updatedOrderItem;
};