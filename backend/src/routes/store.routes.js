import express from 'express';
import {
  createStoreController,
  getStoresController,
  getStoreController,
  updateStoreController,
  deleteStoreController
} from '../controllers/store.controller.js';
import { authMiddleware } from '../middleware/auth.middleware.js';
import { roleMiddleware } from '../middleware/roleMiddleware.js';

const router = express.Router();

// Admin-only routes
router.post('/', authMiddleware, roleMiddleware(['ADMIN']), createStoreController);
router.patch('/:id', authMiddleware, roleMiddleware(['ADMIN']), updateStoreController);
router.delete('/:id', authMiddleware, roleMiddleware(['ADMIN']), deleteStoreController);

// All authenticated users can list stores
router.get('/', authMiddleware, getStoresController);
router.get('/:id', authMiddleware, getStoreController);

export default router;
