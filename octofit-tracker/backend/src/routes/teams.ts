import { Router } from 'express';
import { connectToDatabase } from '../config/database.js';
import { Team } from '../models/team.js';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    await connectToDatabase();
    const teams = await Team.find().lean();
    res.json(teams);
  } catch (error) {
    res.status(500).json({ message: 'Unable to fetch teams', error });
  }
});

router.post('/', async (req, res) => {
  try {
    await connectToDatabase();
    const team = await Team.create(req.body);
    res.status(201).json(team);
  } catch (error) {
    res.status(500).json({ message: 'Unable to create team', error });
  }
});

export default router;
