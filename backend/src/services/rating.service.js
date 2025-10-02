import pool from '../db.js';

// Submit a new rating
export const submitRating = async ({ user_id, store_id, rating }) => {
  const result = await pool.query(
    `INSERT INTO ratings (user_id, store_id, rating)
     VALUES ($1,$2,$3)
     ON CONFLICT (user_id, store_id)
     DO UPDATE SET rating = $3, updated_at = NOW()
     RETURNING id, user_id, store_id, rating`,
    [user_id, store_id, rating]
  );
  return result.rows[0];
};

// Get all ratings for a specific store
export const getStoreRatings = async (store_id) => {
  const result = await pool.query(
    `SELECT r.id, r.user_id, u.name as user_name, r.rating, r.created_at
     FROM ratings r
     JOIN users u ON u.id = r.user_id
     WHERE r.store_id = $1`,
    [store_id]
  );
  return result.rows;
};

// Get average rating of a store
export const getStoreAvgRating = async (store_id) => {
  const result = await pool.query(
    `SELECT ROUND(AVG(rating)::numeric, 2) AS avg_rating
     FROM ratings
     WHERE store_id = $1`,
    [store_id]
  );
  return result.rows[0].avg_rating || 0;
};
export const createRating = async ({ userId, storeId, rating }) => {
  const result = await pool.query(
    `INSERT INTO ratings (user_id, store_id, rating)
     VALUES ($1, $2, $3)
     ON CONFLICT (user_id, store_id)
     DO UPDATE SET rating = EXCLUDED.rating
     RETURNING *`,
    [userId, storeId, rating]
  );
  return result.rows[0];
};

export const createOrUpdateRating = async (userId, storeId, rating) => {
  const existing = await pool.query(
    'SELECT * FROM ratings WHERE user_id=$1 AND store_id=$2',
    [userId, storeId]
  );

  if (existing.rows.length > 0) {
    const result = await pool.query(
      'UPDATE ratings SET rating=$1, updated_at=NOW() WHERE user_id=$2 AND store_id=$3 RETURNING *',
      [rating, userId, storeId]
    );
    return result.rows[0];
  } else {
    const result = await pool.query(
      'INSERT INTO ratings (user_id, store_id, rating) VALUES ($1,$2,$3) RETURNING *',
      [userId, storeId, rating]
    );
    return result.rows[0];
  }
};