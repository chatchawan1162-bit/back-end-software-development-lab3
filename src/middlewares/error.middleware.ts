import {Request, Response, NextFunction} from "express";
import { AppError } from "../types/item.types";

export const globalErrorHandler = (err: Error, req: Request, res: Response, next: NextFunction): void => {
    const statusCode = err instanceof AppError ? err.statusCode : 500;
    const message = err.message || 'Internal Server Error';

    console.error(`[ERROR] ${req.method} ${req.originalUrl} -> ${res.statusCode}: ${message}`);

    res.status(statusCode).json({
        status: 'error',
        statusCode,
        message,
        path: req.originalUrl,
        timestamp: new Date().toLocaleDateString()
        
    })
};