import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import connectDB from './config/db.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

// Load env vars
dotenv.config();

// Connect to Database
const startServer = async () => {
  try {
    await connectDB();
    
    const app = express();
    
    // Body parser
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));
    app.use(cookieParser());
    
    // Security & Logger
    app.use(helmet());
    app.use(cors({
      origin: [
        'http://localhost:3000',
        'http://localhost:3001',
        'http://localhost:3002',
        'http://127.0.0.1:3000',
        'http://127.0.0.1:3001',
        'http://127.0.0.1:3002'
      ],
      credentials: true
    }));
    app.use(morgan('dev'));
    
    // Routes
    const authRoutes = (await import('./routes/authRoutes.js')).default;
    const productRoutes = (await import('./routes/productRoutes.js')).default;
    const categoryRoutes = (await import('./routes/categoryRoutes.js')).default;
    const orderRoutes = (await import('./routes/orderRoutes.js')).default;
    
    app.use('/api/auth', authRoutes);
    app.use('/api/products', productRoutes);
    app.use('/api/categories', categoryRoutes);
    app.use('/api/orders', orderRoutes);
    
    app.get('/', (req, res) => {
      res.send('API is running...');
    });
    
    // Error Middleware
    app.use(notFound);
    app.use(errorHandler);
    
    const PORT = process.env.PORT || 5000;
    
    app.listen(PORT, () => {
      console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
    });
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

startServer();
