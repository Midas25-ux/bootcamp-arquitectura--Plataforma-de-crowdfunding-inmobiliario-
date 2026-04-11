import { ApiError } from '../utils/api-error.js';

export function errorHandler(err, req, res, next) {
  const statusCode = err instanceof ApiError ? err.statusCode : 500;
  const message = err.message || 'Error interno del servidor';
  const details = err instanceof ApiError ? err.details : null;

  res.status(statusCode).json({
    success: false,
    error: { message, ...(details && { details }), statusCode },
    timestamp: new Date().toISOString(),
  });
}
