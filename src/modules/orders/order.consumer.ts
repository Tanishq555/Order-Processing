
import { Order } from './order.model';
import * as inventoryService from '../products/product.service';
import * as paymentService from '../payments/payment.service';
import * as notificationService from '../notifications/notification.service';

export const createOrderConsumer = async (order: Order) => {
  // call inventory service to update inventory
await inventoryService.createInventoryLogService({
    productId: order.productId,
    change: -order.quantity, 
    reason: 'Order created'
  });
  // call payment service to create payment
await paymentService.initiatePaymentService({
    userId: order.userId,
    orderId: order.id,
    paymentMethod: 'credit_card',
    amount: order.totalAmount,
    status: 'PENDING'
  });
  // call notification service to send notification
await notificationService.createNotificationService({
    userId: order.userId,
    message: `New order created: ${order.id}`,
    type: 'ORDER'
  });
};


    