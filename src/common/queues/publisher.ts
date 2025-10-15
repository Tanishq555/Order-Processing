import { Channel } from 'amqplib';
import { rabbitMQ, rabbitMQConfig } from '../../config/rabbitmq';
import { MessageType } from './messageTypes';
import { logger } from '../utils/logger';

export class MessagePublisher {
  private get channel(): Channel {
    return rabbitMQ.getChannel();
  }

  async publishOrderMessage(message: MessageType): Promise<boolean> {
    try {
      const routingKey = this.getRoutingKey(message.type);
      const queue = rabbitMQConfig.queues.orders;

      // Bind queue to exchange with routing key
      await this.channel.bindQueue(queue, rabbitMQConfig.exchange, routingKey);

      const published = this.channel.publish(
        rabbitMQConfig.exchange,
        routingKey,
        Buffer.from(JSON.stringify(message)),
        {
          persistent: true,
          messageId: message.id,
          timestamp: message.timestamp.getTime(),
          headers: {
            type: message.type,
            source: message.source,
            version: message.version,
          },
        }
      );

      if (published) {
        logger.info(`✅ Order message published: ${message.type} - ${message.id}`);
      } else {
        logger.error(`⚠️ Order message publish failed: ${message.type} - ${message.id}`);
      }

      return published;
    } catch (error) {
      logger.error(`❌ Failed to publish order message:`, error);
      return false;
    }
  }

  async publishPaymentMessage(message: MessageType): Promise<boolean> {
    try {
      const routingKey = this.getRoutingKey(message.type);
      const queue = rabbitMQConfig.queues.payments;

      // Bind queue to exchange with routing key
      await this.channel.bindQueue(queue, rabbitMQConfig.exchange, routingKey);

      const published = this.channel.publish(
        rabbitMQConfig.exchange,
        routingKey,
        Buffer.from(JSON.stringify(message)),
        {
          persistent: true,
          messageId: message.id,
          timestamp: message.timestamp.getTime(),
          headers: {
            type: message.type,
            source: message.source,
            version: message.version,
          },
        }
      );

      if (published) {
        logger.info(`✅ Payment message published: ${message.type} - ${message.id}`);
      } else {
        logger.error(`⚠️ Payment message publish failed: ${message.type} - ${message.id}`);
      }

      return published;
    } catch (error) {
      logger.error(`❌ Failed to publish payment message:`, error);
      return false;
    }
  }

  async publishNotificationMessage(message: MessageType): Promise<boolean> {
    try {
      const routingKey = this.getRoutingKey(message.type);
      const queue = rabbitMQConfig.queues.notifications;

      // Bind queue to exchange with routing key
      await this.channel.bindQueue(queue, rabbitMQConfig.exchange, routingKey);

      const published = this.channel.publish(
        rabbitMQConfig.exchange,
        routingKey,
        Buffer.from(JSON.stringify(message)),
        {
          persistent: true,
          messageId: message.id,
          timestamp: message.timestamp.getTime(),
          headers: {
            type: message.type,
            source: message.source,
            version: message.version,
          },
        }
      );

      if (published) {
        logger.info(`✅ Notification message published: ${message.type} - ${message.id}`);
      } else {
        logger.error(`⚠️ Notification message publish failed: ${message.type} - ${message.id}`);
      }

      return published;
    } catch (error) {
      logger.error(`❌ Failed to publish notification message:`, error);
      return false;
    }
  }

  async publishInventoryMessage(message: MessageType): Promise<boolean> {
    try {
      const routingKey = this.getRoutingKey(message.type);
      const queue = rabbitMQConfig.queues.inventory;

      // Bind queue to exchange with routing key
      await this.channel.bindQueue(queue, rabbitMQConfig.exchange, routingKey);

      const published = this.channel.publish(
        rabbitMQConfig.exchange,
        routingKey,
        Buffer.from(JSON.stringify(message)),
        {
          persistent: true,
          messageId: message.id,
          timestamp: message.timestamp.getTime(),
          headers: {
            type: message.type,
            source: message.source,
            version: message.version,
          },
        }
      );

      if (published) {
        logger.info(`✅ Inventory message published: ${message.type} - ${message.id}`);
      } else {
        logger.error(`⚠️ Inventory message publish failed: ${message.type} - ${message.id}`);
      }

      return published;
    }
    catch (error) {
      logger.error(`❌ Failed to publish inventory message:`, error);
      return false;
    }
  }

  private getRoutingKey(messageType: string): string {
    switch (messageType) {
      case 'order.created':
        return rabbitMQConfig.routingKeys.orderCreated;
      case 'order.updated':
        return rabbitMQConfig.routingKeys.orderUpdated;
      case 'order.cancelled':
        return rabbitMQConfig.routingKeys.orderCancelled;
      case 'order.completed':
        return rabbitMQConfig.routingKeys.orderCompleted;
      case 'payment.processed':
        return rabbitMQConfig.routingKeys.paymentProcessed;
      case 'payment.failed':
        return rabbitMQConfig.routingKeys.paymentFailed;
      case 'notification.sent':
        return rabbitMQConfig.routingKeys.notificationSent;
      case 'inventory.updated':
        return rabbitMQConfig.routingKeys.inventoryUpdated;
      default:
        throw new Error(`Unknown message type: ${messageType}`);
    }
  }
}

// Singleton instance
export const messagePublisher = new MessagePublisher();
