import { numeric, integer, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const products = pgTable('products', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description').notNull(),
  price: numeric('price').notNull(),
  stock: integer('stock').notNull(),
  category: text('category').notNull(),
  created_at: timestamp('created_at').notNull().defaultNow(),
  updated_at: timestamp('updated_at').notNull().defaultNow(),
});

export type Product = typeof products.$inferSelect;
export type NewProduct = typeof products.$inferInsert;
export type ProductUpdate = typeof products.$inferSelect;

export const inventory_logs = pgTable('inventory_logs', {
  id: serial('id').primaryKey(),
  productId: integer('product_id').notNull().references(() => products.id),
  change: integer('change').notNull(),
  reason: text('reason').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

export type InventoryLog = typeof inventory_logs.$inferSelect;
export type NewInventoryLog = typeof inventory_logs.$inferInsert;
export type InventoryLogUpdate = typeof inventory_logs.$inferSelect;