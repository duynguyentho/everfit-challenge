import { HttpException, HttpStatus } from '@nestjs/common';
import { ApiError } from '../interfaces/api-response.interface';

export class MetricError extends HttpException {
  constructor(error: ApiError) {
    super(
      {
        success: false,
        error: {
          code: error.code,
          message: error.message,
          details: error.details,
        },
        meta: {
          timestamp: new Date().toISOString(),
        },
      },
      error.statusCode,
    );
  }
}

export class ValidationError extends MetricError {
  constructor(message: string, details?: any) {
    super({
      code: 'VALIDATION_ERROR',
      message,
      details,
      statusCode: HttpStatus.BAD_REQUEST,
    });
  }
}

export class ConversionError extends MetricError {
  constructor(message: string, details?: any) {
    super({
      code: 'CONVERSION_ERROR',
      message,
      details,
      statusCode: HttpStatus.BAD_REQUEST,
    });
  }
}

export class NotFoundError extends MetricError {
  constructor(message: string, details?: any) {
    super({
      code: 'NOT_FOUND',
      message,
      details,
      statusCode: HttpStatus.NOT_FOUND,
    });
  }
}

export class InternalServerError extends MetricError {
  constructor(message: string, details?: any) {
    super({
      code: 'INTERNAL_SERVER_ERROR',
      message,
      details,
      statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
    });
  }
}

export class DatabaseError extends MetricError {
  constructor(message: string, details?: any) {
    super({
      code: 'DATABASE_ERROR',
      message,
      details,
      statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
    });
  }
}

export class BusinessLogicError extends MetricError {
  constructor(message: string, details?: any) {
    super({
      code: 'BUSINESS_LOGIC_ERROR',
      message,
      details,
      statusCode: HttpStatus.BAD_REQUEST,
    });
  }
}
