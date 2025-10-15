import { pgTable, serial, timestamp, text } from 'drizzle-orm/pg-core';
import { numeric, integer } from 'drizzle-orm/pg-core';
import { users } from '../users/users.model';
import { orders } from '../orders/order.model';

export enum PaymentStatus {
  PENDING = 'pending',
  SUCCESS = 'success',
  FAILED = 'failed',
}

export const payments = pgTable('payments', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id),
  orderId: integer('order_id').notNull().references(() => orders.id),
  paymentMethod: text('payment_method').notNull(),
  transactionId: integer('transaction_id').notNull().default(Math.random() * 1000000000),
  status: text('status').notNull().default(PaymentStatus.PENDING),
  amount: numeric('amount').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),

});

export type Payment = typeof payments.$inferSelect;
export type NewPayment = typeof payments.$inferInsert;
export type PaymentUpdate = typeof payments.$inferSelect;