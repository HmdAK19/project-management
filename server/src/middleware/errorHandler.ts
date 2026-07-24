import { Request, Response, NextFunction } from 'express';

export interface AppError extends Error {
  statusCode?: number;
  details?: unknown;
}

export class NotFoundError extends Error {
  statusCode = 404;
  constructor(resource: string, id: string) {
    super(`${resource} with id '${id}' not found`);
    this.name = 'NotFoundError';
  }
}

export class ValidationError extends Error {
  statusCode = 400;
  details: unknown;
  constructor(message: string, details?: unknown) {
    super(message);
    this.name = 'ValidationError';
    this.details = details;
  }
}

export class ConflictError extends Error {
  statusCode = 409;
  constructor(message: string) {
    super(message);
    this.name = 'ConflictError';
  }
}

export class UnauthorizedError extends Error {
  statusCode = 401;
  constructor(message = 'Authentication required') {
    super(message);
    this.name = 'UnauthorizedError';
  }
}

export class ForbiddenError extends Error {
  statusCode = 403;
  constructor(message = "Access denied") {
    super(message);
    this.name = "ForbiddenError";
  }
}
export function errorHandler(
  err: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  // Express identifies error middleware by its four-argument signature.
  void _next;
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  const timestamp = new Date().toISOString();
  if (statusCode >= 500) {
    console.error(`[${timestamp}] ERROR:`, err);
  } else if (statusCode !== 401) {
    console.warn(`[${timestamp}] ${statusCode}: ${message}`);
  }

  res.status(statusCode).json({
    success: false,
    error: {
      message,
      ...(err.details !== undefined ? { details: err.details } : {}),
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
    },
  });
}
