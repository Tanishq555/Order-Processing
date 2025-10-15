import { db } from '../../config/db';
import * as productModel from './product.model';
import { eq } from 'drizzle-orm';

export const getAllProducts = async (): Promise<productModel.Product[]> => {
  const allProducts = await db.select().from(productModel.products);
  return allProducts;
};

export const getProductById = async (id: string): Promise<productModel.Product> => {
  const product = await db.select().from(productModel.products).where(eq(productModel.products.id, Number(id))).limit(1);
  return product[0];
};

export const createProduct = async (product: productModel.NewProduct): Promise<productModel.Product> => {
  const [newProduct] = await db.insert(productModel.products).values(product).returning();
  return newProduct;
};

export const updateProduct = async (product: productModel.ProductUpdate): Promise<productModel.Product> => {
  const [updatedProduct] = await db.update(productModel.products).set(product).where(eq(productModel.products.id, product.id)).returning();
  return updatedProduct;
};

export const deleteProduct = async (id: string): Promise<void> => {
  await db.delete(productModel.products).where(eq(productModel.products.id, Number(id)));
};

export const updateOrderItem = async (orderItem: productModel.ProductUpdate): Promise<productModel.Product> => {
  const [updatedOrderItem] = await db.update(productModel.products).set(orderItem).where(eq(productModel.products.id, orderItem.id)).returning();
  return updatedOrderItem;
};

export const createInventoryLog = async (inventoryLog: productModel.NewInventoryLog): Promise<productModel.InventoryLog> => {
  const [newInventoryLog] = await db.insert(productModel.inventory_logs).values(inventoryLog).returning();
  return newInventoryLog;
};

export const updateInventoryLog = async (inventoryLog: productModel.InventoryLogUpdate): Promise<productModel.InventoryLog> => {
  const [updatedInventoryLog] = await db.update(productModel.inventory_logs).set(inventoryLog).where(eq(productModel.inventory_logs.id, inventoryLog.id)).returning();
  return updatedInventoryLog;
};