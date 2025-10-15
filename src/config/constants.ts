import dotenv from 'dotenv';
dotenv.config();

export const PORT = process.env.PORT || 3000;
export const DATABASE_URL = process.env.DATABASE_URL || 'postgresql://postgres:postgres123@localhost:5432/order_processing';
export const RABBITMQ_URL = process.env.RABBITMQ_URL || 'amqp://admin:admin123@localhost:5672';
export const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:3000';
export const NODE_ENV = process.env.NODE_ENV || 'development';
export const JWT_SECRET: string = (process.env.JWT_SECRET) || 'your-secret-key';
export const RABBITMQ_EXCHANGE = process.env.RABBITMQ_EXCHANGE || 'order_processing_exchange';
export const RABBITMQ_QUEUE_ORDERS = process.env.RABBITMQ_QUEUE_ORDERS || 'orders_queue';
export const RABBITMQ_QUEUE_PAYMENTS = process.env.RABBITMQ_QUEUE_PAYMENTS || 'payments_queue';
export const RABBITMQ_QUEUE_NOTIFICATIONS = process.env.RABBITMQ_QUEUE_NOTIFICATIONS || 'notifications_queue';
export const RABBITMQ_QUEUE_INVENTORY = process.env.RABBITMQ_QUEUE_INVENTORY || 'inventory_queue';