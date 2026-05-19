import express, {
   type Application,
   type Request,
   type Response,
} from 'express';
import { logger } from './middleware/logger';
import { globalErrorHandler } from './middleware/globalErorHandler';
import authRoutes from './api/routes/auth.route';

const app: Application = express();

app.use(logger);
app.use(express.json());

app.get('/', async (req: Request, res: Response) => {
   res.send('This is express server');
});

app.use('/auth', authRoutes);

app.use(globalErrorHandler);
export default app;
