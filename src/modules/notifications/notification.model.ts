import { pgTable, serial, timestamp, text } from 'drizzle-orm/pg-core';
import { integer } from 'drizzle-orm/pg-core';
import { users } from '../users/users.model';

export enum NotificationType {
  ORDER = 'order',
  PAYMENT = 'payment',
  PRODUCT = 'product',
}

export const notifications = pgTable('notifications', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id),
  message: text('message').notNull(),
  type: text('type').notNull().default(NotificationType.ORDER),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

export type Notification = typeof notifications.$inferSelect;
export type NewNotification = typeof notifications.$inferInsert;