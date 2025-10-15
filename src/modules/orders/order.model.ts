// order models
import { pgTable, serial, timestamp, text } from 'drizzle-orm/pg-core';
import { numeric, integer } from 'drizzle-orm/pg-core';
import { users } from '../users/users.model';
import { products } from '../products/product.model';

export enum OrderStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
}

export const orders = pgTable('orders', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id),
  productId: integer('product_id').notNull().references(() => products.id),
  status: text('status').notNull().default(OrderStatus.PENDING),
  quantity: integer('quantity').notNull(),
  totalAmount: numeric('total_amount').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

export type Order = typeof orders.$inferSelect;
export type NewOrder = typeof orders.$inferInsert;
export type OrderUpdate = typeof orders.$inferSelect;


export const orderItems = pgTable('order_items', {
  id: serial('id').primaryKey(),
  orderId: integer('order_id').notNull().references(() => orders.id),
  productId: integer('product_id').notNull().references(() => products.id),
  quantity: integer('quantity').notNull(),
  price: numeric('price').notNull(),
}); 

export type OrderItem = typeof orderItems.$inferSelect;
export type NewOrderItem = typeof orderItems.$inferInsert;
export type OrderItemUpdate = typeof orderItems.$inferSelect;
