import {NextFunction, Request, Response} from 'express';
import {ValidationError as ClassValidationError} from 'class-validator';
import {BaseError as SequelizeError} from 'sequelize';

interface ExtendedError extends Error {
  statusCode?: number;
  details?: any;
}

export const errorHandler = (
  err: ExtendedError,
  req: Request,
  res: Response,
  _next: NextFunction
) => {
  console.error('Error:', err);

  let status = 500;
  let message = 'Внутренняя ошибка сервера';
  let details = null;

  // 1. Ошибки от class-validator
  if (Array.isArray(err) && err[0] instanceof ClassValidationError) {
    status = 400;
    message = 'Ошибка валидации';
    details = err.map(e => ({
      property: e.property,
      constraints: e.constraints
    }));
  }
  // 2. Ошибки с кастомным статусом
  else if (err.statusCode) {
    status = err.statusCode;
    message = err.message;
    details = err.details ?? null;
  }
  // 3. Sequelize ошибки
  else if (err instanceof SequelizeError) {
    status = 400;
    message = 'Ошибка базы данных';
    details = err.message;
  }
  // 4. Обычные ошибки
  else if (err instanceof Error) {
    status = 500;
    message = err.message;
  }

  res.status(status).json({ message, details });
};
