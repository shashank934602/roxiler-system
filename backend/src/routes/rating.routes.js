import express from 'express';
import { authMiddleware } from '../middleware/auth.middleware.js';
import { roleMiddleware } from '../middleware/roleMiddleware.js';
import { submitRatingController, getStoreRatingsController, createRatingController } from '../controllers/rating.controller.js';

const router = express.Router();

// Normal user submits or updates rating
router.post('/', authMiddleware, roleMiddleware(['USER']), submitRatingController);
// routes/rating.routes.js
router.post("/:storeId", authMiddleware, createRatingController);


// Admin or Store Owner: view all ratings for a store
router.get('/store/:storeId', authMiddleware, roleMiddleware(['ADMIN','STORE_OWNER']), getStoreRatingsController);

export default router;
