import { NewPayment, Payment, PaymentUpdate } from './payment.model';
import { initiatePayment, getPaymentById, getPaymentByOrderId, updatePayment } from './payment.repository';

export const initiatePaymentService = async (payment: NewPayment): Promise<Payment> => {
  return initiatePayment(payment);
};

export const getPaymentByIdService = async (id: string): Promise<Payment> => {
  return getPaymentById(id);
};

export const getPaymentByOrderIdService = async (orderId: string): Promise<Payment> => {
  return getPaymentByOrderId(orderId);
};

export const updatePaymentService = async (payment: PaymentUpdate): Promise<Payment> => {
  return updatePayment(payment);
};