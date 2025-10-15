import amqp, { Channel } from 'amqplib';
import { RABBITMQ_EXCHANGE, RABBITMQ_QUEUE_NOTIFICATIONS, RABBITMQ_QUEUE_ORDERS, RABBITMQ_QUEUE_PAYMENTS, RABBITMQ_QUEUE_INVENTORY, RABBITMQ_URL } from './constants';
import { logger } from '../common/utils/logger';
export interface RabbitMQConfig {
  url: string;
  exchange: string;
  queues: {
    orders: string;
    payments: string;
    notifications: string;
    inventory: string;
  };
  routingKeys: {
    orderCreated: string;
    orderUpdated: string;
    orderCancelled: string;
    orderCompleted: string;
    paymentProcessed: string;
    paymentFailed: string;
    notificationSent: string;
    inventoryUpdated: string;
  };
}

export const rabbitMQConfig: RabbitMQConfig = {
  url: RABBITMQ_URL,
  exchange: RABBITMQ_EXCHANGE,
  queues: {
    orders: RABBITMQ_QUEUE_ORDERS,
    payments: RABBITMQ_QUEUE_PAYMENTS,
    notifications: RABBITMQ_QUEUE_NOTIFICATIONS,
    inventory: RABBITMQ_QUEUE_INVENTORY,
  },
  routingKeys: {
    orderCreated: 'order.created',
    orderUpdated: 'order.updated',
    orderCancelled: 'order.cancelled',
    orderCompleted: 'order.completed',
    paymentProcessed: 'payment.processed',
    paymentFailed: 'payment.failed',
    notificationSent: 'notification.sent',
    inventoryUpdated: 'inventory.updated',
  },
};

export class RabbitMQConnection {
  private connection: any | null = null;
  private channel: Channel | null = null;
  private config: RabbitMQConfig;

  constructor(config: RabbitMQConfig) {
    this.config = config;
  }

  async connect(): Promise<void> {
    try {
      this.connection = (await amqp.connect(this.config.url)) as any;
      this.channel = await (this.connection as any).createChannel();

      // Set up exchange
      await this.channel!.assertExchange(this.config.exchange, 'topic', {
        durable: true,
      });

      // Set up queues
      for (const [queueName, queue] of Object.entries(this.config.queues)) {
        await this.channel!.assertQueue(queue, {
          durable: true,
        });
      }

      // use custom logger
      
      logger.info('✅ RabbitMQ connected successfully');
    } catch (error) {
      logger.error('❌ RabbitMQ connection failed:', error);
      throw error;
    }
  }

  async disconnect(): Promise<void> {
    try {
      if (this.channel) {
        await this.channel.close();
        this.channel = null;
      }
      if (this.connection) {
        await (this.connection as any).close();
        this.connection = null;
      }
      logger.info('✅ RabbitMQ disconnected successfully');
    } catch (error) {
      logger.error('❌ RabbitMQ disconnect failed:', error);
    }
  }

  getChannel(): Channel {
    if (!this.channel) {
      throw new Error('RabbitMQ channel not initialized. Call connect() first.');
    }
    return this.channel;
  }

  isConnected(): boolean {
    return this.connection !== null && this.channel !== null;
  }
}

// Singleton instance
export const rabbitMQ = new RabbitMQConnection(rabbitMQConfig);
