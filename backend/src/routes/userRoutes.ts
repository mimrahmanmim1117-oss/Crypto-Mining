import type { UserRow } from '../types';
import express, { Request, Response } from 'express';
import db from './src/database';

const router = express.Router();

// Fetch users data from the database
router.get('/users', (req: Request, res: Response) => {
  db.query('SELECT * FROM users', (err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Error fetching users from database' });
    }
    res.json(results);  // Send users data as response
  });
});

export default router;
