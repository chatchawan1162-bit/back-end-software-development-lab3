import express, {Request, Response, NextFunction} from 'express' ;
import { requestLogger } from './middlewares/logger.middleware';
 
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

app.listen(PORT,()=>{
    console.log(`Sever is running at http://localhost:${PORT}`);
})
 
 