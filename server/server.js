import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import dns from 'node:dns';
import { connectDB } from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import postRoutes from './routes/postRoutes.js'; // <-- Correctly imported here!

dotenv.config();

// Use Google/Cloudflare DNS so the MongoDB SRV lookup works
dns.setServers(['8.8.8.8', '1.1.1.1']);

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

// Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes); // <-- Correctly mounted here!

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});