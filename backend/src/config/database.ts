import mongoose from 'mongoose';
import * as dotenv from 'dotenv';

dotenv.config();

export const connectDatabase = async () => {
  try {
    const dbUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/product_management';

    await mongoose.connect(dbUri);
    console.log("✅ MongoDB Connected Successfully");
    console.log(`🗄️ Database: ${dbUri}`);
  } catch (error) {
    console.error("❌ Database Connection Error:", error);
    process.exit(1);
  }
};
