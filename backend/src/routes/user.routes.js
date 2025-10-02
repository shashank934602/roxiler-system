import express from 'express';
import {
  createUserController,
  getUsersController,
  getUserController,
  updatePasswordController
} from '../controllers/user.controller.js';
import { authMiddleware } from '../middleware/auth.middleware.js';
 // make sure this exists
import { roleMiddleware } from '../middleware/roleMiddleware.js';

const router = express.Router();

// Admin-only routes
router.post('/', authMiddleware, roleMiddleware(['ADMIN']), createUserController);
router.get('/', authMiddleware, roleMiddleware(['ADMIN']), getUsersController);
router.get('/:id', authMiddleware, roleMiddleware(['ADMIN']), getUserController);

// Normal user route to update own password
router.patch('/me/password', authMiddleware, updatePasswordController);

export default router;
