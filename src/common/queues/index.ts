export { rabbitMQ, rabbitMQConfig, RabbitMQConnection } from '../../config/rabbitmq';
export { MessagePublisher, messagePublisher } from './publisher';
export { MessageConsumer, messageConsumer, MessageHandler } from './consumer';
export {
  MessageType,
  OrderMessage,
  PaymentMessage,
  NotificationMessage,
  BaseMessage,
  createOrderMessage,
  createPaymentMessage,
  createNotificationMessage,
  createInventoryMessage,
  InventoryMessage,
} from './messageTypes';
import { logger } from '../utils/logger';
import { rabbitMQ as rabbitMQInstance } from '../../config/rabbitmq';
import { messageConsumer as consumerInstance } from './consumer';

// Queue initialization function
export async function initializeQueues(): Promise<void> {
  try {
    // Connect to RabbitMQ
    await rabbitMQInstance.connect();
    
    // Start consuming messages
    await consumerInstance.startConsuming();
    
    logger.info('✅ RabbitMQ queues initialized successfully');
  } catch (error) {
    logger.error('❌ Failed to initialize RabbitMQ queues:', error);
    throw error;
  }
}

// Graceful shutdown function
export async function shutdownQueues(): Promise<void> {
  try {
    await rabbitMQInstance.disconnect();
    logger.info('✅ RabbitMQ queues shutdown successfully');
  } catch (error) {
    logger.error('❌ Failed to shutdown RabbitMQ queues:', error);
  }
}
