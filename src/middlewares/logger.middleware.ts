import {Request, Response, NextFunction} from "express";

export const requestLogger = (req: Request, res: Response, next: NextFunction): void => {
    const startTime = Date.now();
    const timeStamp = new Date().toISOString();

    res.on('finish', () => {
        const durationMs = Date.now()-startTime;
        console.log(`[${timeStamp}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${durationMs} ms.)` );
    });

    next();
}