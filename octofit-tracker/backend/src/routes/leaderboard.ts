import { Router } from 'express';
import { connectToDatabase } from '../config/database.js';
import { Activity } from '../models/activity.js';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    await connectToDatabase();
    const leaderboard = await Activity.aggregate([
      { $group: { _id: '$userId', totalPoints: { $sum: '$points' }, activities: { $sum: 1 } } },
      { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'user' } },
      { $unwind: '$user' },
      { $project: { _id: 0, name: '$user.name', points: '$totalPoints', activities: 1 } },
      { $sort: { points: -1 } },
    ]);

    res.json(leaderboard.length ? leaderboard : [
      { name: 'Ava', points: 320, activities: 3 },
      { name: 'Ben', points: 280, activities: 2 },
      { name: 'Mina', points: 250, activities: 2 },
    ]);
  } catch (error) {
    res.status(500).json({ message: 'Unable to build leaderboard', error });
  }
});

export default router;
