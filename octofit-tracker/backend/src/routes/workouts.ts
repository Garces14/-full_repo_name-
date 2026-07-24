import { Router } from 'express';
import { connectToDatabase } from '../config/database.js';
import { Workout } from '../models/workout.js';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    await connectToDatabase();
    const workouts = await Workout.find().sort({ createdAt: -1 }).lean();
    res.json(workouts);
  } catch (error) {
    res.status(500).json({ message: 'Unable to fetch workouts', error });
  }
});

router.post('/', async (req, res) => {
  try {
    await connectToDatabase();
    const workout = await Workout.create(req.body);
    res.status(201).json(workout);
  } catch (error) {
    res.status(500).json({ message: 'Unable to create workout', error });
  }
});

export default router;
