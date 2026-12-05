import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import process from 'node:process';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import commentRoutes from './routes/commentRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({ success: true, message: 'MtaaConnect backend is running!' });
});

app.use('/api/auth', authRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/posts/:postId/comments', commentRoutes);

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`MtaaConnect backend running on port ${PORT}`);
  });
};

startServer();
