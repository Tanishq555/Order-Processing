import { messageConsumer, OrderMessage, createPaymentMessage, messagePublisher, createInventoryMessage, PaymentMessage, createOrderMessage, createNotificationMessage } from './index';
import { logger } from '../utils/logger';
import * as productService from '../../modules/products/product.service';
import * as paymentService from '../../modules/payments/payment.service';
  
export function registerQueueListeners(): void {
  // Listen for order.created events
  messageConsumer.registerHandler('order', async (message) => {
    const msg = message as OrderMessage;
    if (msg.type === 'order.created'){
    const { orderId, userId, items, totalAmount } = msg.data;
    logger.info(`[orders] order.created received orderId=${orderId} userId=${userId} items=${items?.length || 0} total=${totalAmount}`);

    // Reduce inventory stock per item
    for (const item of items || []) { 
      try {
        const product = await productService.getProductByIdService(String(item.productId));
        const newStock = Math.max(0, Number(product.stock) - Number(item.quantity));
        await productService.updateProductService({ ...product, stock: newStock });

        // Publish inventory message
        const inventoryMsg = createInventoryMessage('inventory.updated', {
          productId: String(product.id),
          stock: newStock,
          change: -Number(item.quantity),
        });
        await messagePublisher.publishInventoryMessage(inventoryMsg);
      } catch (e) {
        logger.error(`[inventory] failed to adjust stock for product ${item.productId}`, e as any);
      }
    }

    // Initiate payment
    try {
      const payment = await paymentService.initiatePaymentService({
        userId: Number(userId),
        orderId: Number(orderId),
        paymentMethod: 'credit_card',
        amount: Number(totalAmount),
      } as any);

      // Publish payment message (pending → can be updated by real processor later)
      const paymentMsg = createPaymentMessage('payment.processed', {
        paymentId: String(payment.id),
        orderId: String(payment.orderId),
        userId: String(payment.userId),
        amount: Number(payment.amount),
        currency: 'USD',
        paymentMethod: 'credit_card',
        status: 'pending',
      });
      await messagePublisher.publishPaymentMessage(paymentMsg);
    } catch (e) {
      logger.error('[payment] failed to initiate payment', e as any);
    }
  }
  else if (msg.type === 'order.updated'){
    const { orderId, userId, items, totalAmount, status } = msg.data;
    logger.info(`[orders] order.updated received orderId=${orderId} userId=${userId} items=${items?.length || 0} total=${totalAmount} status=${status}`);
    return;
  }
  else if (msg.type === 'order.cancelled'){
    return;
  }
  else if (msg.type === 'order.completed'){
    const { orderId, userId, items, totalAmount, status } = msg.data;
    logger.info(`[orders] order.completed received orderId=${orderId} userId=${userId} items=${items?.length || 0} total=${totalAmount} status=${status}`);
    messagePublisher.publishOrderMessage(createOrderMessage('order.completed', {
      orderId: String(orderId),
      userId: String(userId),
      status: 'completed'
    }));
    return;
  }
  else {
    return;
  }
});

}

  // Handle payment success/failed events
  messageConsumer.registerHandler('payment', async (message) => {
    const msg = message as PaymentMessage;
    if (msg.type === 'payment.processed' && msg.data?.status === 'success') {
      const { orderId, userId } = msg.data;
      logger.info(`[payment] success for orderId=${orderId}`);
      await messagePublisher.publishOrderMessage(createOrderMessage('order.completed', {
        orderId: String(orderId),
        userId: String(userId),
        status: 'completed',
      }));
      await messagePublisher.publishNotificationMessage(createNotificationMessage({
        userId: String(userId),
        orderId: String(orderId),
        subject: 'Order completed',
        content: `Your order ${orderId} has been completed.`,
        status: 'sent',
        channel: 'email',
      }));
    } else if (msg.type === 'payment.failed') {
      const { orderId, userId, failureReason } = (msg.data || {}) as any;
      logger.info(`[payment] failed for orderId=${orderId}`);
      await messagePublisher.publishNotificationMessage(createNotificationMessage({
        userId: String(userId || ''),
        orderId: String(orderId || ''),
        subject: 'Payment failed',
        content: `Payment for order ${orderId} failed: ${failureReason || 'unknown reason'}.`,
        status: 'sent',
        channel: 'email',
      }));
    }
  });

 


