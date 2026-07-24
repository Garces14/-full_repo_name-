import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import { getApiBaseUrl } from './config/api.js';
import { connectToDatabase } from './config/database.js';
import activityRoutes from './routes/activities.js';
import leaderboardRoutes from './routes/leaderboard.js';
import teamRoutes from './routes/teams.js';
import userRoutes from './routes/users.js';
import workoutRoutes from './routes/workouts.js';

dotenv.config();

const app = express();
const port = Number(process.env.PORT ?? 8000);
const host = process.env.HOST ?? '0.0.0.0';

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'octofit-tracker-api',
    timestamp: new Date().toISOString(),
    apiBaseUrl: getApiBaseUrl(),
  });
});

app.use('/api/activities', activityRoutes);
app.use('/api/leaderboard', leaderboardRoutes);
app.use('/api/teams', teamRoutes);
app.use('/api/users', userRoutes);
app.use('/api/workouts', workoutRoutes);

async function startServer() {
  try {
    await connectToDatabase();
    app.listen(port, host, () => {
      console.log(`OctoFit API listening on http://${host}:${port}`);
      console.log(`API base URL: ${getApiBaseUrl()}`);
    });
  } catch (error) {
    console.error('Failed to start OctoFit API:', error);
    process.exit(1);
  }
}

startServer();
