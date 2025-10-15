// Message types for order processing system

export interface BaseMessage {
  id: string;
  timestamp: Date;
  source: string;
  version: string;
}

export interface OrderMessage extends BaseMessage {
  type: 'order.created' | 'order.updated' | 'order.cancelled' | 'order.completed';
  data: Partial<{
    orderId: string;
    userId: string;
    status: 'pending' | 'processing' | 'cancelled' | 'completed';
    items: Array<{
      productId: string;
      quantity: number;
      price: number;
    }>;
    totalAmount: number;
  }>;
}

export interface PaymentMessage extends BaseMessage {
  type: 'payment.processed' | 'payment.failed' | 'payment.completed';
  data: Partial<{
    paymentId: string;
    orderId: string;
    userId: string;
    amount: number;
    currency: string;
    paymentMethod: 'credit_card' | 'debit_card' | 'paypal' | 'bank_transfer';
    status: 'success' | 'failed' | 'pending';
    transactionId?: string;
    failureReason?: string;
  }>;
}

export interface NotificationMessage extends BaseMessage {
  type: 'notification.sent';
  data: Partial<{
    notificationId: string;
    userId: string;
    orderId?: string;
    paymentId?: string;
    channel: 'email' | 'sms' | 'push';
    subject: string;
    content: string;
    status: 'sent' | 'failed' | 'pending';
    sentAt?: Date;
    failureReason?: string;
  }>;
}

export interface InventoryMessage extends BaseMessage {
  type: 'inventory.updated';
  data: Partial<{
    productId: string;
    stock: number;
    change: number;
  }>;
}

export type MessageType = OrderMessage | PaymentMessage | NotificationMessage | InventoryMessage;

// Message factory functions
export const createOrderMessage = (
  type: OrderMessage['type'],
  data: Partial<OrderMessage['data']>
): OrderMessage => ({
  id: `order_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
  timestamp: new Date(),
  source: 'order-processing-service',
  version: '1.0.0',
  type,
  data: data as Partial<OrderMessage['data']>,
});

export const createPaymentMessage = (
  type: PaymentMessage['type'],
  data: Partial<PaymentMessage['data']>
): PaymentMessage => ({
  id: `payment_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
  timestamp: new Date(),
  source: 'payment-processing-service',
  version: '1.0.0',
  type,
  data: data as Partial<PaymentMessage['data']>,
});

export const createNotificationMessage = (
  data: Partial<NotificationMessage['data']>
): NotificationMessage => ({
  id: `notification_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
  timestamp: new Date(),
  source: 'notification-service',
  version: '1.0.0',
  type: 'notification.sent',
  data: data as Partial<NotificationMessage['data']>,
});

export const createInventoryMessage = (
  type: InventoryMessage['type'],
  data: Partial<InventoryMessage['data']>
): InventoryMessage => ({
  id: `inventory_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
  timestamp: new Date(),
  source: 'inventory-service',
  version: '1.0.0',
  type,
  data: data as Partial<InventoryMessage['data']>,
});
