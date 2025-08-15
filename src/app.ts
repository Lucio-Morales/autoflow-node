import express from 'express';
import cors from 'cors';
import carRoutes from './routes/carRoutes';
import userRoutes from './routes/userRoutes';
import { errorHandler } from './middlewares/errorHandler';

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/cars', carRoutes);
app.use('/api/users', userRoutes);

// Error handler
app.use(errorHandler);

export default app;
