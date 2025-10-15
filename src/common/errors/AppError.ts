import { ErrorCode, ErrorMessages, HttpStatusCodes } from './errorCodes';

export interface ErrorDetails {
  field?: string;
  value?: any;
  constraint?: string;
  [key: string]: any;
}

export class AppError extends Error {
  public readonly code: ErrorCode;
  public readonly statusCode: number;
  public readonly isOperational: boolean;
  public readonly details?: ErrorDetails;
  public readonly timestamp: Date;
  public readonly stack?: string;

  constructor(
    code: ErrorCode,
    message?: string,
    details?: ErrorDetails,
    isOperational: boolean = true
  ) {
    const errorMessage = message || ErrorMessages[code];
    super(errorMessage);

    this.name = 'AppError';
    this.code = code;
    this.statusCode = HttpStatusCodes[code];
    this.isOperational = isOperational;
    this.details = details;
    this.timestamp = new Date();

    // Capture stack trace
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, AppError);
    }

    // Ensure the stack property is available
    this.stack = this.stack || (new Error()).stack;
  }

  // Static factory methods for common errors
  static badRequest(message?: string, details?: ErrorDetails): AppError {
    return new AppError(ErrorCode.BAD_REQUEST, message, details);
  }

  static unauthorized(message?: string, details?: ErrorDetails): AppError {
    return new AppError(ErrorCode.UNAUTHORIZED, message, details);
  }

  static forbidden(message?: string, details?: ErrorDetails): AppError {
    return new AppError(ErrorCode.FORBIDDEN, message, details);
  }

  static notFound(message?: string, details?: ErrorDetails): AppError {
    return new AppError(ErrorCode.NOT_FOUND, message, details);
  }

  static conflict(message?: string, details?: ErrorDetails): AppError {
    return new AppError(ErrorCode.CONFLICT, message, details);
  }

  static validationError(message?: string, details?: ErrorDetails): AppError {
    return new AppError(ErrorCode.VALIDATION_ERROR, message, details);
  }

  static internalError(message?: string, details?: ErrorDetails): AppError {
    return new AppError(ErrorCode.INTERNAL_SERVER_ERROR, message, details);
  }

  // Order specific errors
  static orderNotFound(orderId?: string): AppError {
    return new AppError(
      ErrorCode.ORDER_NOT_FOUND,
      `Order not found${orderId ? `: ${orderId}` : ''}`,
      orderId ? { orderId } : undefined
    );
  }

  static orderAlreadyProcessed(orderId: string): AppError {
    return new AppError(
      ErrorCode.ORDER_ALREADY_PROCESSED,
      `Order ${orderId} has already been processed`,
      { orderId }
    );
  }

  static orderCannotBeCancelled(orderId: string, currentStatus: string): AppError {
    return new AppError(
      ErrorCode.ORDER_CANNOT_BE_CANCELLED,
      `Order ${orderId} cannot be cancelled from status: ${currentStatus}`,
      { orderId, currentStatus }
    );
  }

  // Payment specific errors
  static paymentNotFound(paymentId?: string): AppError {
    return new AppError(
      ErrorCode.PAYMENT_NOT_FOUND,
      `Payment not found${paymentId ? `: ${paymentId}` : ''}`,
      paymentId ? { paymentId } : undefined
    );
  }

  static paymentFailed(paymentId: string, reason?: string): AppError {
    return new AppError(
      ErrorCode.PAYMENT_FAILED,
      `Payment ${paymentId} failed${reason ? `: ${reason}` : ''}`,
      { paymentId, reason }
    );
  }

  static insufficientFunds(amount: number, available: number): AppError {
    return new AppError(
      ErrorCode.INSUFFICIENT_FUNDS,
      `Insufficient funds. Required: ${amount}, Available: ${available}`,
      { required: amount, available }
    );
  }

  // Product specific errors
  static productNotFound(productId?: string): AppError {
    return new AppError(
      ErrorCode.PRODUCT_NOT_FOUND,
      `Product not found${productId ? `: ${productId}` : ''}`,
      productId ? { productId } : undefined
    );
  }

  static productOutOfStock(productId: string, requested: number, available: number): AppError {
    return new AppError(
      ErrorCode.PRODUCT_OUT_OF_STOCK,
      `Product ${productId} is out of stock. Requested: ${requested}, Available: ${available}`,
      { productId, requested, available }
    );
  }

  // Database specific errors
  static databaseError(message: string, details?: ErrorDetails): AppError {
    return new AppError(ErrorCode.DATABASE_QUERY_ERROR, message, details);
  }

  static duplicateRecord(resource: string, identifier: string): AppError {
    return new AppError(
      ErrorCode.DUPLICATE_RECORD,
      `${resource} with identifier '${identifier}' already exists`,
      { resource, identifier }
    );
  }

  // Queue specific errors
  static queueConnectionError(service: string): AppError {
    return new AppError(
      ErrorCode.QUEUE_CONNECTION_ERROR,
      `Failed to connect to ${service} queue`,
      { service }
    );
  }

  static messagePublishFailed(queue: string, messageId?: string): AppError {
    return new AppError(
      ErrorCode.MESSAGE_PUBLISH_FAILED,
      `Failed to publish message to ${queue}${messageId ? `: ${messageId}` : ''}`,
      { queue, messageId }
    );
  }

  // Serialize error for logging
  toJSON(): Record<string, any> {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      statusCode: this.statusCode,
      isOperational: this.isOperational,
      details: this.details,
      timestamp: this.timestamp.toISOString(),
      stack: this.stack,
    };
  }

  // Convert to plain object for API responses
  toResponse(): {
    error: {
      code: string;
      message: string;
      statusCode: number;
      timestamp: string;
      details?: ErrorDetails;
    };
  } {
    return {
      error: {
        code: this.code,
        message: this.message,
        statusCode: this.statusCode,
        timestamp: this.timestamp.toISOString(),
        ...(this.details && { details: this.details }),
      },
    };
  }
}
