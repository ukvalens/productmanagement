import express from 'express';
import cors from 'cors';
import * as dotenv from 'dotenv';
import productRoutes from './routes/productRoutes';
import { connectDatabase } from './config/database';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/products', productRoutes);

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`
  });
});

// Start Server
const startServer = async () => {
  await connectDatabase();
  app.listen(PORT, () => {
    console.log("==================================================");
    console.log("🚀 PRODUCT MANAGEMENT SYSTEM API");
    console.log("==================================================");
    console.log(`📍 Server: http://localhost:${PORT}`);
    console.log("🛍️ Products API:");
    console.log(`   ➜ GET    /api/products`);
    console.log(`   ➜ POST   /api/products`);
    console.log(`   ➜ GET    /api/products/:id`);
    console.log(`   ➜ PUT    /api/products/:id`);
    console.log(`   ➜ DELETE /api/products/:id`);
    console.log("==================================================");
  });
};

startServer();
export default app;
