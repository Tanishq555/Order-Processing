import { db } from '../../config/db';
import { NewPayment, Payment, payments, PaymentUpdate } from './payment.model';
import { eq } from 'drizzle-orm';

export const initiatePayment = async (payment: NewPayment): Promise<Payment> => {
  const [newPayment] = await db.insert(payments).values(payment).returning();
  return newPayment;
};

export const getPaymentById = async (id: string): Promise<Payment> => {
  const payment = await db.select().from(payments).where(eq(payments.id, Number(id))).limit(1);
  return payment[0];
};

export const getPaymentByOrderId = async (orderId: string): Promise<Payment> => {
  const payment = await db.select().from(payments).where(eq(payments.orderId, Number(orderId))).limit(1);
  return payment[0];
};

export const updatePayment = async (payment: PaymentUpdate): Promise<Payment> => {
  const [updatedPayment] = await db.update(payments).set(payment).where(eq(payments.id, payment.id)).returning();
  return updatedPayment;
};