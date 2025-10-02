import pool from '../db.js';

// Admin: Create a new store
export const createStore = async ({ name, email, address, owner_id }) => {
  const result = await pool.query(
    `INSERT INTO stores (name, email, address, owner_id)
     VALUES ($1,$2,$3,$4)
     RETURNING id, name, email, address, owner_id`,
    [name, email, address, owner_id]
  );
  return result.rows[0];
};

// Get all stores with optional search & sorting
export const getStores = async ({ searchName, searchAddress, sort='id', order='ASC', userId }) => {
  let query = `
  SELECT s.id, s.name, s.address, s.email,
         ROUND(AVG(r.rating)::numeric, 2) AS averageRating,
         ur.rating AS user_rating
  FROM stores s
  LEFT JOIN ratings r ON r.store_id = s.id
  LEFT JOIN ratings ur ON ur.store_id = s.id AND ur.user_id = $1
  WHERE 1=1
`;

  const values = [userId || 0];
  


  if (searchName) {
    query += ` AND s.name ILIKE $${i}`;
    values.push(`%${searchName}%`);
    i++;
  }
  if (searchAddress) {
    query += ` AND s.address ILIKE $${i}`;
    values.push(`%${searchAddress}%`);
    i++;
  }

  query += ` GROUP BY s.id, ur.rating ORDER BY ${sort} ${order}`;
  const result = await pool.query(query, values);
  return result.rows;
//   const sanitizedStores = storesResult.rows.map(s => ({
//   ...s,
//   name: s.name || "",
//   email: s.email || "",
//   address: s.address || "",
//   average_rating: s.average_rating || 0
// }));
//   return sanitizedStores;

};  

// Get store by ID
export const getStoreById = async (id) => {
  const result = await pool.query('SELECT * FROM stores WHERE id=$1', [id]);
  return result.rows[0];
};

// Update store (admin)
export const updateStore = async (id, { name, email, address, owner_id }) => {
  const result = await pool.query(
    `UPDATE stores SET name=$1, email=$2, address=$3, owner_id=$4, updated_at=NOW()
     WHERE id=$5 RETURNING *`,
    [name, email, address, owner_id, id]
  );
  return result.rows[0];
};

// Delete store (admin)
export const deleteStore = async (id) => {
  await pool.query('DELETE FROM stores WHERE id=$1', [id]);
  return { message: 'Store deleted' };
};
