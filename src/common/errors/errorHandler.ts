import { Request, Response, NextFunction } from 'express';
import { AppError } from './AppError';
import { ErrorCode } from './errorCodes';
import { NODE_ENV } from '../../config/constants';

export interface ErrorResponse {
  error: {
    code: string;
    message: string;
    statusCode: number;
    timestamp: string;
    path: string;
    method: string;
    details?: any;
    stack?: string;
  };
}

export class ErrorHandler {
  // Handle operational errors (AppError instances)
  private static handleOperationalError(
    err: AppError,
    req: Request,
    res: Response
  ): void {
    const response = {
      error: {
        code: err.code,
        message: err.message,
        statusCode: err.statusCode,
        timestamp: err.timestamp.toISOString(),
        path: req.path,
        method: req.method,
        ...(err.details && { details: err.details }),
        ...(NODE_ENV === 'development' && { stack: err.stack }),
      },
    };

    res.status(err.statusCode).json(response);
  }

  // Handle programming errors (non-operational errors)
  private static handleProgrammingError(
    err: Error,
    req: Request,
    res: Response
  ): void {
    console.error('🚨 Programming Error:', err);

    const response = {
      error: {
        code: ErrorCode.INTERNAL_SERVER_ERROR,
        message: NODE_ENV === 'production' 
          ? 'Something went wrong!' 
          : err.message,
        statusCode: 500,
        timestamp: new Date().toISOString(),
        path: req.path,
        method: req.method,
        ...(NODE_ENV === 'development' && { 
          stack: err.stack,
          originalError: err.name 
        }),
      },
    };

    res.status(500).json(response);
  }

  // Handle validation errors (Joi, express-validator, etc.)
  private static handleValidationError(
    err: any,
    req: Request,
    res: Response
  ): void {
    let message = 'Validation failed';
    let details: any = undefined;

    // Joi validation errors
    if (err.details && Array.isArray(err.details)) {
      const joiErrors = err.details.map((detail: any) => ({
        field: detail.path?.join('.') || detail.context?.key,
        message: detail.message,
        value: detail.context?.value,
      }));
      details = { validationErrors: joiErrors };
      message = 'Validation failed';
    }

    // Express-validator errors
    else if (err.errors && Array.isArray(err.errors)) {
      details = { validationErrors: err.errors };
      message = 'Validation failed';
    }

    // Generic validation error
    else {
      message = err.message || 'Validation failed';
      details = err.details;
    }

    const response = {
      error: {
        code: ErrorCode.VALIDATION_ERROR,
        message,
        statusCode: 400,
        timestamp: new Date().toISOString(),
        path: req.path,
        method: req.method,
        ...(details && { details }),
        ...(NODE_ENV === 'development' && { stack: err.stack }),
      },
    };

    res.status(400).json(response);
  }

  // Handle database errors
  private static handleDatabaseError(
    err: any,
    req: Request,
    res: Response
  ): void {
    let message = 'Database error occurred';
    let code = ErrorCode.DATABASE_QUERY_ERROR;
    let statusCode = 500;

    // PostgreSQL errors
    if (err.code) {
      switch (err.code) {
        case '23505': // Unique violation
          code = ErrorCode.DUPLICATE_RECORD;
          message = 'Duplicate record found';
          statusCode = 409;
          break;
        case '23503': // Foreign key violation
          code = ErrorCode.BAD_REQUEST;
          message = 'Referenced record not found';
          statusCode = 400;
          break;
        case '23502': // Not null violation
          code = ErrorCode.VALIDATION_ERROR;
          message = 'Required field is missing';
          statusCode = 400;
          break;
        default:
          message = `Database error: ${err.message}`;
      }
    }

    const response = {
      error: {
        code,
        message,
        statusCode,
        timestamp: new Date().toISOString(),
        path: req.path,
        method: req.method,
        ...(NODE_ENV === 'development' && { 
          stack: err.stack,
          databaseError: err.message 
        }),
      },
    };

    res.status(statusCode).json(response);
  }

  // Handle JSON parsing errors
  private static handleJsonError(
    err: any,
    req: Request,
    res: Response
  ): void {
    const response = {
      error: {
        code: ErrorCode.BAD_REQUEST,
        message: 'Invalid JSON format',
        statusCode: 400,
        timestamp: new Date().toISOString(),
        path: req.path,
        method: req.method,
        ...(NODE_ENV === 'development' && { 
          stack: err.stack,
          jsonError: err.message 
        }),
      },
    };

    res.status(400).json(response);
  }

  // Main error handler middleware
  static handle(
    err: Error | AppError,
    req: Request,
    res: Response,
    next: NextFunction
  ): void {
    // Log error for monitoring
    console.error(`❌ Error [${req.method} ${req.path}]:`, {
      name: err.name,
      message: err.message,
      stack: err.stack,
      timestamp: new Date().toISOString(),
      userAgent: req.get('User-Agent'),
      ip: req.ip,
    });

    // Handle different types of errors
    if (err instanceof AppError) {
      return ErrorHandler.handleOperationalError(err, req, res);
    }

    // Handle validation errors
    if (err.name === 'ValidationError' || err.name === 'BadRequestError') {
      return ErrorHandler.handleValidationError(err, req, res);
    }

    // Handle database errors
    if (err.name === 'DatabaseError' || (err as any).code?.startsWith('23')) {
      return ErrorHandler.handleDatabaseError(err, req, res);
    }

    // Handle JSON parsing errors
    if (err instanceof SyntaxError && 'body' in err) {
      return ErrorHandler.handleJsonError(err, req, res);
    }

    // Handle JWT errors
    if (err.name === 'JsonWebTokenError') {
      return ErrorHandler.handleOperationalError(
        new AppError(ErrorCode.TOKEN_INVALID, 'Invalid token'),
        req,
        res
      );
    }

    if (err.name === 'TokenExpiredError') {
      return ErrorHandler.handleOperationalError(
        new AppError(ErrorCode.TOKEN_EXPIRED, 'Token has expired'),
        req,
        res
      );
    }

    // Handle other programming errors
    ErrorHandler.handleProgrammingError(err, req, res);
  }

  // Handle 404 errors (route not found)
  static handleNotFound(req: Request, res: Response): void {
    const response = {
      error: {
        code: ErrorCode.NOT_FOUND,
        message: `Route ${req.originalUrl} not found`,
        statusCode: 404,
        timestamp: new Date().toISOString(),
        path: req.path,
        method: req.method,
      },
    };

    res.status(404).json(response);
  }

  // Handle unhandled promise rejections
  static handleUnhandledRejection(reason: any, promise: Promise<any>): void {
    console.error('🚨 Unhandled Promise Rejection:', {
      reason,
      promise,
      timestamp: new Date().toISOString(),
    });

    // In production, you might want to exit the process
    if (NODE_ENV === 'production') {
      process.exit(1);
    }
  }

  // Handle uncaught exceptions
  static handleUncaughtException(error: Error): void {
    console.error('🚨 Uncaught Exception:', {
      name: error.name,
      message: error.message,
      stack: error.stack,
      timestamp: new Date().toISOString(),
    });

    // Exit the process
    process.exit(1);
  }

  // Setup global error handlers
  static setupGlobalHandlers(): void {
    // Handle unhandled promise rejections
    process.on('unhandledRejection', ErrorHandler.handleUnhandledRejection);

    // Handle uncaught exceptions
    process.on('uncaughtException', ErrorHandler.handleUncaughtException);

    console.log('✅ Global error handlers setup complete');
  }
}

// Export the main error handler middleware
export const errorHandler = ErrorHandler.handle;
export const notFoundHandler = ErrorHandler.handleNotFound;
