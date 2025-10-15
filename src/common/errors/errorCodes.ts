// Error codes for the order processing system

export enum ErrorCode {
  // General errors
  INTERNAL_SERVER_ERROR = 'INTERNAL_SERVER_ERROR',
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  UNAUTHORIZED = 'UNAUTHORIZED',
  FORBIDDEN = 'FORBIDDEN',
  NOT_FOUND = 'NOT_FOUND',
  CONFLICT = 'CONFLICT',
  BAD_REQUEST = 'BAD_REQUEST',

  // Authentication & Authorization
  INVALID_CREDENTIALS = 'INVALID_CREDENTIALS',
  TOKEN_EXPIRED = 'TOKEN_EXPIRED',
  TOKEN_INVALID = 'TOKEN_INVALID',
  INSUFFICIENT_PERMISSIONS = 'INSUFFICIENT_PERMISSIONS',
  USER_NOT_FOUND = 'USER_NOT_FOUND',
  USER_ALREADY_EXISTS = 'USER_ALREADY_EXISTS',

  // Order related errors
  ORDER_NOT_FOUND = 'ORDER_NOT_FOUND',
  ORDER_ALREADY_PROCESSED = 'ORDER_ALREADY_PROCESSED',
  ORDER_CANNOT_BE_CANCELLED = 'ORDER_CANNOT_BE_CANCELLED',
  ORDER_STATUS_INVALID = 'ORDER_STATUS_INVALID',
  ORDER_ITEMS_REQUIRED = 'ORDER_ITEMS_REQUIRED',
  ORDER_AMOUNT_INVALID = 'ORDER_AMOUNT_INVALID',

  // Payment related errors
  PAYMENT_NOT_FOUND = 'PAYMENT_NOT_FOUND',
  PAYMENT_ALREADY_PROCESSED = 'PAYMENT_ALREADY_PROCESSED',
  PAYMENT_FAILED = 'PAYMENT_FAILED',
  PAYMENT_METHOD_INVALID = 'PAYMENT_METHOD_INVALID',
  PAYMENT_AMOUNT_MISMATCH = 'PAYMENT_AMOUNT_MISMATCH',
  INSUFFICIENT_FUNDS = 'INSUFFICIENT_FUNDS',

  // Product related errors
  PRODUCT_NOT_FOUND = 'PRODUCT_NOT_FOUND',
  PRODUCT_OUT_OF_STOCK = 'PRODUCT_OUT_OF_STOCK',
  PRODUCT_QUANTITY_INVALID = 'PRODUCT_QUANTITY_INVALID',
  PRODUCT_PRICE_INVALID = 'PRODUCT_PRICE_INVALID',

  // Notification errors
  NOTIFICATION_FAILED = 'NOTIFICATION_FAILED',
  INVALID_NOTIFICATION_CHANNEL = 'INVALID_NOTIFICATION_CHANNEL',
  NOTIFICATION_RECIPIENT_INVALID = 'NOTIFICATION_RECIPIENT_INVALID',

  // Database errors
  DATABASE_CONNECTION_ERROR = 'DATABASE_CONNECTION_ERROR',
  DATABASE_QUERY_ERROR = 'DATABASE_QUERY_ERROR',
  DATABASE_TRANSACTION_ERROR = 'DATABASE_TRANSACTION_ERROR',
  RECORD_NOT_FOUND = 'RECORD_NOT_FOUND',
  DUPLICATE_RECORD = 'DUPLICATE_RECORD',

  // Queue/Message errors
  QUEUE_CONNECTION_ERROR = 'QUEUE_CONNECTION_ERROR',
  MESSAGE_PUBLISH_FAILED = 'MESSAGE_PUBLISH_FAILED',
  MESSAGE_CONSUME_FAILED = 'MESSAGE_CONSUME_FAILED',
  INVALID_MESSAGE_FORMAT = 'INVALID_MESSAGE_FORMAT',
  MESSAGE_PROCESSING_ERROR = 'MESSAGE_PROCESSING_ERROR',

  // External service errors
  EXTERNAL_SERVICE_ERROR = 'EXTERNAL_SERVICE_ERROR',
  PAYMENT_GATEWAY_ERROR = 'PAYMENT_GATEWAY_ERROR',
  EMAIL_SERVICE_ERROR = 'EMAIL_SERVICE_ERROR',
  SMS_SERVICE_ERROR = 'SMS_SERVICE_ERROR',
}

export const ErrorMessages: Record<ErrorCode, string> = {
  // General errors
  [ErrorCode.INTERNAL_SERVER_ERROR]: 'An internal server error occurred',
  [ErrorCode.VALIDATION_ERROR]: 'Validation failed',
  [ErrorCode.UNAUTHORIZED]: 'Unauthorized access',
  [ErrorCode.FORBIDDEN]: 'Access forbidden',
  [ErrorCode.NOT_FOUND]: 'Resource not found',
  [ErrorCode.CONFLICT]: 'Resource conflict',
  [ErrorCode.BAD_REQUEST]: 'Bad request',

  // Authentication & Authorization
  [ErrorCode.INVALID_CREDENTIALS]: 'Invalid credentials provided',
  [ErrorCode.TOKEN_EXPIRED]: 'Token has expired',
  [ErrorCode.TOKEN_INVALID]: 'Invalid token provided',
  [ErrorCode.INSUFFICIENT_PERMISSIONS]: 'Insufficient permissions',
  [ErrorCode.USER_NOT_FOUND]: 'User not found',
  [ErrorCode.USER_ALREADY_EXISTS]: 'User already exists',

  // Order related errors
  [ErrorCode.ORDER_NOT_FOUND]: 'Order not found',
  [ErrorCode.ORDER_ALREADY_PROCESSED]: 'Order has already been processed',
  [ErrorCode.ORDER_CANNOT_BE_CANCELLED]: 'Order cannot be cancelled',
  [ErrorCode.ORDER_STATUS_INVALID]: 'Invalid order status',
  [ErrorCode.ORDER_ITEMS_REQUIRED]: 'Order must contain items',
  [ErrorCode.ORDER_AMOUNT_INVALID]: 'Invalid order amount',

  // Payment related errors
  [ErrorCode.PAYMENT_NOT_FOUND]: 'Payment not found',
  [ErrorCode.PAYMENT_ALREADY_PROCESSED]: 'Payment has already been processed',
  [ErrorCode.PAYMENT_FAILED]: 'Payment processing failed',
  [ErrorCode.PAYMENT_METHOD_INVALID]: 'Invalid payment method',
  [ErrorCode.PAYMENT_AMOUNT_MISMATCH]: 'Payment amount does not match order amount',
  [ErrorCode.INSUFFICIENT_FUNDS]: 'Insufficient funds',

  // Product related errors
  [ErrorCode.PRODUCT_NOT_FOUND]: 'Product not found',
  [ErrorCode.PRODUCT_OUT_OF_STOCK]: 'Product is out of stock',
  [ErrorCode.PRODUCT_QUANTITY_INVALID]: 'Invalid product quantity',
  [ErrorCode.PRODUCT_PRICE_INVALID]: 'Invalid product price',

  // Notification errors
  [ErrorCode.NOTIFICATION_FAILED]: 'Notification failed to send',
  [ErrorCode.INVALID_NOTIFICATION_CHANNEL]: 'Invalid notification channel',
  [ErrorCode.NOTIFICATION_RECIPIENT_INVALID]: 'Invalid notification recipient',

  // Database errors
  [ErrorCode.DATABASE_CONNECTION_ERROR]: 'Database connection error',
  [ErrorCode.DATABASE_QUERY_ERROR]: 'Database query error',
  [ErrorCode.DATABASE_TRANSACTION_ERROR]: 'Database transaction error',
  [ErrorCode.RECORD_NOT_FOUND]: 'Record not found',
  [ErrorCode.DUPLICATE_RECORD]: 'Duplicate record found',

  // Queue/Message errors
  [ErrorCode.QUEUE_CONNECTION_ERROR]: 'Queue connection error',
  [ErrorCode.MESSAGE_PUBLISH_FAILED]: 'Failed to publish message',
  [ErrorCode.MESSAGE_CONSUME_FAILED]: 'Failed to consume message',
  [ErrorCode.INVALID_MESSAGE_FORMAT]: 'Invalid message format',
  [ErrorCode.MESSAGE_PROCESSING_ERROR]: 'Message processing error',

  // External service errors
  [ErrorCode.EXTERNAL_SERVICE_ERROR]: 'External service error',
  [ErrorCode.PAYMENT_GATEWAY_ERROR]: 'Payment gateway error',
  [ErrorCode.EMAIL_SERVICE_ERROR]: 'Email service error',
  [ErrorCode.SMS_SERVICE_ERROR]: 'SMS service error',
};

export const HttpStatusCodes: Record<ErrorCode, number> = {
  // General errors
  [ErrorCode.INTERNAL_SERVER_ERROR]: 500,
  [ErrorCode.VALIDATION_ERROR]: 400,
  [ErrorCode.UNAUTHORIZED]: 401,
  [ErrorCode.FORBIDDEN]: 403,
  [ErrorCode.NOT_FOUND]: 404,
  [ErrorCode.CONFLICT]: 409,
  [ErrorCode.BAD_REQUEST]: 400,

  // Authentication & Authorization
  [ErrorCode.INVALID_CREDENTIALS]: 401,
  [ErrorCode.TOKEN_EXPIRED]: 401,
  [ErrorCode.TOKEN_INVALID]: 401,
  [ErrorCode.INSUFFICIENT_PERMISSIONS]: 403,
  [ErrorCode.USER_NOT_FOUND]: 404,
  [ErrorCode.USER_ALREADY_EXISTS]: 409,

  // Order related errors
  [ErrorCode.ORDER_NOT_FOUND]: 404,
  [ErrorCode.ORDER_ALREADY_PROCESSED]: 409,
  [ErrorCode.ORDER_CANNOT_BE_CANCELLED]: 400,
  [ErrorCode.ORDER_STATUS_INVALID]: 400,
  [ErrorCode.ORDER_ITEMS_REQUIRED]: 400,
  [ErrorCode.ORDER_AMOUNT_INVALID]: 400,

  // Payment related errors
  [ErrorCode.PAYMENT_NOT_FOUND]: 404,
  [ErrorCode.PAYMENT_ALREADY_PROCESSED]: 409,
  [ErrorCode.PAYMENT_FAILED]: 400,
  [ErrorCode.PAYMENT_METHOD_INVALID]: 400,
  [ErrorCode.PAYMENT_AMOUNT_MISMATCH]: 400,
  [ErrorCode.INSUFFICIENT_FUNDS]: 400,

  // Product related errors
  [ErrorCode.PRODUCT_NOT_FOUND]: 404,
  [ErrorCode.PRODUCT_OUT_OF_STOCK]: 400,
  [ErrorCode.PRODUCT_QUANTITY_INVALID]: 400,
  [ErrorCode.PRODUCT_PRICE_INVALID]: 400,

  // Notification errors
  [ErrorCode.NOTIFICATION_FAILED]: 500,
  [ErrorCode.INVALID_NOTIFICATION_CHANNEL]: 400,
  [ErrorCode.NOTIFICATION_RECIPIENT_INVALID]: 400,

  // Database errors
  [ErrorCode.DATABASE_CONNECTION_ERROR]: 500,
  [ErrorCode.DATABASE_QUERY_ERROR]: 500,
  [ErrorCode.DATABASE_TRANSACTION_ERROR]: 500,
  [ErrorCode.RECORD_NOT_FOUND]: 404,
  [ErrorCode.DUPLICATE_RECORD]: 409,

  // Queue/Message errors
  [ErrorCode.QUEUE_CONNECTION_ERROR]: 500,
  [ErrorCode.MESSAGE_PUBLISH_FAILED]: 500,
  [ErrorCode.MESSAGE_CONSUME_FAILED]: 500,
  [ErrorCode.INVALID_MESSAGE_FORMAT]: 400,
  [ErrorCode.MESSAGE_PROCESSING_ERROR]: 500,

  // External service errors
  [ErrorCode.EXTERNAL_SERVICE_ERROR]: 500,
  [ErrorCode.PAYMENT_GATEWAY_ERROR]: 500,
  [ErrorCode.EMAIL_SERVICE_ERROR]: 500,
  [ErrorCode.SMS_SERVICE_ERROR]: 500,
};
