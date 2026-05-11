import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { join } from 'path';
import { initDatabase } from './database';
import authRoutes from './routes/auth';
import magazineRoutes from './routes/magazine';
import newsRoutes from './routes/news';
import topicRoutes from './routes/topic';
import favoriteRoutes from './routes/favorite';
import cacheRoutes from './routes/cache';
import subscriptionRoutes from './routes/subscription';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', authRoutes);
app.use('/api/magazine', magazineRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/topic', topicRoutes);
app.use('/api/favorite', favoriteRoutes);
app.use('/api/cache', cacheRoutes);
app.use('/api/subscription', subscriptionRoutes);

app.use(express.static(join(__dirname, '../../frontend/dist')));

app.get('*', (req, res) => {
  res.sendFile(join(__dirname, '../../frontend/dist', 'index.html'));
});

initDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});