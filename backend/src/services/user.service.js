import pool from '../db.js';
import { hashPassword } from '../utils/password.js';
import bcrypt from 'bcrypt';
// Admin can create users
export const createUser = async ({ name, email, password, address, role }) => {
  const hashed = await hashPassword(password);
  const result = await pool.query(
    `INSERT INTO users (name, email, password, address, role)
     VALUES ($1,$2,$3,$4,$5)
     RETURNING id, name, email, role, address`,
    [name, email, hashed, address, role]
  );
  return result.rows[0];
};

// Get all users with optional filters and sorting
export const getUsers = async (filters = {}, sort = 'id', order = 'ASC') => {
  let query = `
    SELECT u.id, u.name, u.email, u.role, u.address,
           ROUND(AVG(r.rating)::numeric, 2) AS owner_rating
    FROM users u
    LEFT JOIN stores s ON s.owner_id = u.id
    LEFT JOIN ratings r ON r.store_id = s.id
    WHERE 1=1
  `;
  const values = [];
  let i = 1;

  for (const key in filters) {
    query += ` AND ${key} ILIKE $${i}`;
    values.push(`%${filters[key]}%`);
    i++;
  }

  query += ` GROUP BY u.id ORDER BY ${sort} ${order}`;

  const result = await pool.query(query, values);

  // sanitize null values
  return result.rows.map(u => ({
    ...u,
    name: u.name || "",
    email: u.email || "",
    address: u.address || "",
    owner_rating: u.owner_rating || 0,
  }));
};


// Get user by ID
export const getUserById = async (id) => {
  const result = await pool.query(
    'SELECT id, name, email, role, address FROM users WHERE id=$1',
    [id]
  );
  return result.rows[0];
};



export const updatePassword = async (userId, newPassword) => {
  const hashedPassword = await bcrypt.hash(newPassword, 10);
  const result = await pool.query(
    `UPDATE users SET password=$1, updated_at=NOW() WHERE id=$2 RETURNING id, name, email`,
    [hashedPassword, userId]
  );
  return result.rows[0];
};

