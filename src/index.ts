import express, {Request, Response, NextFunction} from 'express' ;
import { requestLogger } from './middlewares/logger.middleware';
import { globalErrorHandler } from './middlewares/error.middleware';
import { AppError } from './types/item.types';
 
const app = express();
const PORT = process.env.PORT || 3000;
 
// Static file
app.use('/public', express.static('public'));

// Middleware
app.use(requestLogger);

app.get('/api', (req: Request, res: Response, next: NextFunction) => {
    console.log('1');
    // res.send('1');
    next();
})

app.get('/api', (req: Request, res: Response) => {
    res.send('2');
})
 
app.get('/',(req: Request ,res:Response) =>{
    res.send('welcome to lab 3')
})

// ERROR 404 Route Fallback
app.use((req: Request, _res: Response, next: NextFunction) => {
    next(new AppError(`Route Not Found: ${req.method} ${req.originalUrl}`, 404 ));
})

app.use(globalErrorHandler);

app.listen(PORT,()=>{
    console.log(`Sever is running at http://localhost:${PORT}`);
})
 
 