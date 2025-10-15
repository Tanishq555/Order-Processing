import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { initializeQueues, shutdownQueues } from './common/queues';
import { registerQueueListeners } from './common/queues/listeners';
import { ErrorHandler, errorHandler, notFoundHandler } from './common/errors';
import { PORT } from './config/constants';
import { CORS_ORIGIN } from './config/constants';
import { logger } from './common/utils/logger';
import authRoutes from './modules/auth/auth.route';
import usersRoutes from './modules/users/users.route';
import productsRoutes from './modules/products/product.routes';
import ordersRoutes from './modules/orders/order.routes';
import paymentsRoutes from './modules/payments/payment.routes';
// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(helmet());
app.use(cors({
  origin: CORS_ORIGIN,
  credentials: true,
}));
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/products', productsRoutes);
app.use('/api/orders', ordersRoutes);
app.use('/api/payments', paymentsRoutes);
// Global error handling middleware (must be last)
app.use(notFoundHandler);
app.use(errorHandler);


// Register listeners centrally
registerQueueListeners();

const server = app.listen(PORT, () => {
  logger.info(`🚀 Server running on port ${PORT}`);
  logger.info(`📊 Health check: http://localhost:${PORT}/health`);
  logger.info(`📚 API docs: http://localhost:${PORT}/api`);
  logger.info(`🐰 RabbitMQ Management: http://localhost:15672`);
  logger.info(`🗄️ pgAdmin: http://localhost:5050`);
});

server.on('error', (err) => {
  logger.error('[server:error]', err);
});

// Setup global error handlers
ErrorHandler.setupGlobalHandlers();

// Initialize RabbitMQ queues (non-blocking)
initializeQueues().catch((err) => {
  logger.warn('⚠️ RabbitMQ init failed, continuing without queues');
  logger.error(err);
});

// Graceful shutdown
process.on('SIGTERM', async () => {
  logger.info('🛑 SIGTERM received, shutting down gracefully');
  await shutdownQueues();
  server.close(() => process.exit(0));
});

process.on('SIGINT', async () => {
  logger.info('🛑 SIGINT received, shutting down gracefully');
  await shutdownQueues();
  server.close(() => process.exit(0));
});

export default app;