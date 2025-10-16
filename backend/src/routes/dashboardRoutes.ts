import { Router } from 'express';
import { getDashboardData } from '../controllers/dashboardController';

const router = Router();

// API route for dashboard data
router.get('/home', getDashboardData);

export default router;
