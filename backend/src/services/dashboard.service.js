import pool from '../db.js';

// Admin Dashboard: total users, stores, ratings
export const getAdminDashboard = async () => {
  const usersResult = await pool.query('SELECT COUNT(*) AS total_users FROM users');
  const storesResult = await pool.query('SELECT COUNT(*) AS total_stores FROM stores');
  const ratingsResult = await pool.query('SELECT COUNT(*) AS total_ratings FROM ratings');

  return {
    total_users: parseInt(usersResult.rows[0].total_users),
    total_stores: parseInt(storesResult.rows[0].total_stores),
    total_ratings: parseInt(ratingsResult.rows[0].total_ratings)
  };
};

// Store Owner Dashboard: ratings for their stores
// dashboard.service.js
// dashboard.service.js
export const getOwnerStoreWithRatings = async (owner_id) => {
  // Get the store with numeric average_rating
  const storeResult = await pool.query(
    `SELECT s.id, s.name, s.address,
            ROUND(AVG(r.rating)::numeric, 2)::float AS average_rating
     FROM stores s
     LEFT JOIN ratings r ON r.store_id = s.id
     WHERE s.owner_id = $1
     GROUP BY s.id`,
    [owner_id]
  );

  const store = storeResult.rows[0];

  if (!store) return null;

  // Get the users who rated this store
  const ratingsResult = await pool.query(
    `SELECT u.id, u.name, u.email, r.rating
     FROM ratings r
     JOIN users u ON u.id = r.user_id
     WHERE r.store_id = $1`,
    [store.id]
  );

  return {
    store,
    ratings: ratingsResult.rows.map(r => ({
      user: { id: r.id, name: r.name, email: r.email },
      rating: r.rating
    }))
  };
};