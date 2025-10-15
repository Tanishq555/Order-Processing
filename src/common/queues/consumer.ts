import { Channel, ConsumeMessage } from 'amqplib';
import { rabbitMQ, rabbitMQConfig } from '../../config/rabbitmq';
import { MessageType, OrderMessage, PaymentMessage, NotificationMessage } from './messageTypes';

export interface MessageHandler {
  (message: MessageType): Promise<void>;
}

export class MessageConsumer {
  private get channel(): Channel {
    return rabbitMQ.getChannel();
  }
  private handlers: Map<string, MessageHandler[]> = new Map();


  async startConsuming(): Promise<void> {
    try {
      // Set up queue bindings
      await this.setupQueueBindings();

      // Start consuming from each queue
      await this.consumeFromQueue(
        rabbitMQConfig.queues.orders,
        this.handleOrderMessage.bind(this)
      );

      await this.consumeFromQueue(
        rabbitMQConfig.queues.payments,
        this.handlePaymentMessage.bind(this)
      );

      await this.consumeFromQueue(
        rabbitMQConfig.queues.notifications,
        this.handleNotificationMessage.bind(this)
      );

      console.log('✅ Message consumers started successfully');
    } catch (error) {
      console.error('❌ Failed to start message consumers:', error);
      throw error;
    }
  }

  private async setupQueueBindings(): Promise<void> {
    const { exchange, queues, routingKeys } = rabbitMQConfig;

    // Bind order queue
    await this.channel.bindQueue(queues.orders, exchange, routingKeys.orderCreated);
    await this.channel.bindQueue(queues.orders, exchange, routingKeys.orderUpdated);
    await this.channel.bindQueue(queues.orders, exchange, routingKeys.orderCancelled);
    await this.channel.bindQueue(queues.orders, exchange, routingKeys.orderCompleted);
    // Bind payment queue
    await this.channel.bindQueue(queues.payments, exchange, routingKeys.paymentProcessed);
    await this.channel.bindQueue(queues.payments, exchange, routingKeys.paymentFailed);
    // Bind inventory queue
    await this.channel.bindQueue(queues.inventory, exchange, routingKeys.inventoryUpdated);
    // Bind notification queue
    await this.channel.bindQueue(queues.notifications, exchange, routingKeys.notificationSent);
  }

  private async consumeFromQueue(
    queueName: string,
    messageHandler: (msg: ConsumeMessage | null) => Promise<void>
  ): Promise<void> {
    await this.channel.consume(queueName, messageHandler, {
      noAck: false, // Manual acknowledgment
    });
  }

  private async handleOrderMessage(msg: ConsumeMessage | null): Promise<void> {
    if (!msg) return;

    try {
      const message: OrderMessage = JSON.parse(msg.content.toString());
      console.log(`📨 Received order message: ${message.type} - ${message.id}`);

      // Process the message
      await this.processMessage('order', message);

      // Acknowledge the message
      this.channel.ack(msg);
    } catch (error) {
      console.error('❌ Error processing order message:', error);
      // Reject and requeue the message
      this.channel.nack(msg, false, true);
    }
  }

  private async handlePaymentMessage(msg: ConsumeMessage | null): Promise<void> {
    if (!msg) return;

    try {
      const message: PaymentMessage = JSON.parse(msg.content.toString());
      console.log(`📨 Received payment message: ${message.type} - ${message.id}`);

      // Process the message
      await this.processMessage('payment', message);

      // Acknowledge the message
      this.channel.ack(msg);
    } catch (error) {
      console.error('❌ Error processing payment message:', error);
      // Reject and requeue the message
      this.channel.nack(msg, false, true);
    }
  }

  private async handleNotificationMessage(msg: ConsumeMessage | null): Promise<void> {
    if (!msg) return;

    try {
      const message: NotificationMessage = JSON.parse(msg.content.toString());
      console.log(`📨 Received notification message: ${message.type} - ${message.id}`);

      // Process the message
      await this.processMessage('notification', message);

      // Acknowledge the message
      this.channel.ack(msg);
    } catch (error) {
      console.error('❌ Error processing notification message:', error);
      // Reject and requeue the message
      this.channel.nack(msg, false, true);
    }
  }

  private async processMessage(type: string, message: MessageType): Promise<void> {
    const handlers = this.handlers.get(type) || [];
    
    for (const handler of handlers) {
      try {
        await handler(message);
      } catch (error) {
        console.error(`❌ Error in message handler for ${type}:`, error);
      }
    }
  }

  // Register message handlers
  registerHandler(type: string, handler: MessageHandler): void {
    if (!this.handlers.has(type)) {
      this.handlers.set(type, []);
    }
    this.handlers.get(type)!.push(handler);
  }

  // Remove message handlers
  removeHandler(type: string, handler: MessageHandler): void {
    const handlers = this.handlers.get(type);
    if (handlers) {
      const index = handlers.indexOf(handler);
      if (index > -1) {
        handlers.splice(index, 1);
      }
    }
  }
}

// Singleton instance
export const messageConsumer = new MessageConsumer();
