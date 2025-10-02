import express from 'express';
import { authMiddleware } from '../middleware/auth.middleware.js';
import { roleMiddleware } from '../middleware/roleMiddleware.js';
import { adminDashboardController, ownerDashboardController } from '../controllers/dashboard.controller.js';

const router = express.Router();

// Admin dashboard
router.get('/admin', authMiddleware, roleMiddleware(['ADMIN']), adminDashboardController);

// Store Owner dashboard
router.get('/owner/store', authMiddleware, ownerDashboardController);
export default router;
