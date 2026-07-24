import { Router } from 'express';
import { connectToDatabase } from '../config/database.js';
import { Activity, sampleActivities } from '../models/activity.js';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    await connectToDatabase();
    const activities = await Activity.find().sort({ createdAt: -1 }).lean();
    res.json(activities.length ? activities : sampleActivities);
  } catch (error) {
    res.status(500).json({ message: 'Unable to fetch activities', error });
  }
});

router.post('/', async (req, res) => {
  try {
    await connectToDatabase();
    const activity = await Activity.create(req.body);
    res.status(201).json(activity);
  } catch (error) {
    res.status(500).json({ message: 'Unable to create activity', error });
  }
});

export default router;
