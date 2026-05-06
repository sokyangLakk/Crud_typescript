import { Response } from 'express';


export class HttpError extends Error {
  public readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}


export abstract class BaseController {
  protected static handleSuccess(res: Response, data?: any, statusCode: number = 200): void {
    res.status(statusCode).json({ message: 'success', data });
  }

  protected static handleError(res: Response, error: unknown, fallbackMessage: string): void {
    if (error instanceof HttpError) {
      res.status(error.status).json({ message: 'error', error: error.message });
      return;
    }
    res.status(500).json({ message: 'error', error: fallbackMessage, details: error });
  }
}
