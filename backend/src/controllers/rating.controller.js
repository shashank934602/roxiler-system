import { submitRating, getStoreRatings, getStoreAvgRating ,createRating} from '../services/rating.service.js';
import { createOrUpdateRating } from '../services/rating.service.js';
// Normal user: submit or update rating
export const submitRatingController = async (req, res, next) => {
  try {
    const { store_id, rating } = req.body;

    if (!store_id || !rating) return res.status(400).json({ error: 'Store ID and rating required' });
    if (rating < 1 || rating > 5) return res.status(400).json({ error: 'Rating must be 1-5' });

    const data = await submitRating({ user_id: req.user.id, store_id, rating });
    res.json(data);
  } catch (err) {
    next(err);
  }
};

// Admin or store owner: get all ratings for a store
export const getStoreRatingsController = async (req, res, next) => {
  try {
    const store_id = req.params.storeId;
    const ratings = await getStoreRatings(store_id);
    const avg_rating = await getStoreAvgRating(store_id);
    res.json({ avg_rating, ratings });
  } catch (err) {
    next(err);
  }
};


export const createRatingController = async (req, res, next) => {
  try {
    const storeId = req.params.storeId;
    const userId = req.user.id;
    const { rating } = req.body;

    const savedRating = await createOrUpdateRating(userId, storeId, rating);
    res.json(savedRating);
  } catch (err) {
    next(err);
  }
};
