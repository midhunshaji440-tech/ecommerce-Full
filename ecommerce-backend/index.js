
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

import connectDB from './config/dbConnection.js';

import authenticationRoutes from './routes/authenticationRoutes.js';
import productRoutes from './routes/productRoutes.js';
import userProfileRoutes from './routes/userProfileRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import analyticsRoutes from './routes/analyticsRoutes.js';
import recommendationRoutes from './routes/recommendationRoutes.js';

import errorHandler from './middleware/errorHandler.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'E-commerce Backend API is Running!'
    });
});

// API Routes
app.use('/api/auth', authenticationRoutes);
app.use('/api/products', productRoutes);
app.use('/api/users', userProfileRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/recommendations', recommendationRoutes);

// 404 handler (must come after all routes)
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `Route not found: ${req.originalUrl}`
    });
});

// Global error handler (must be last)
app.use(errorHandler);

// Start server after database connection
const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
};

startServer();
