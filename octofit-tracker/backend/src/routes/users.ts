import { Router } from 'express';
import { connectToDatabase } from '../config/database.js';
import { User } from '../models/user.js';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    await connectToDatabase();
    const users = await User.find().lean();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Unable to fetch users', error });
  }
});

router.post('/', async (req, res) => {
  try {
    await connectToDatabase();
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ message: 'Unable to create user', error });
  }
});

export default router;
