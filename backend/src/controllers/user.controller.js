import { createUser, getUsers, getUserById, updatePassword } from '../services/user.service.js';

export const createUserController = async (req, res, next) => {
  try {
    const user = await createUser(req.body);
    res.status(201).json(user);
  } catch (err) {
    next(err);
  }
};

export const getUsersController = async (req, res, next) => {
  try {
    const filters = req.query.filter || {};
    const sort = req.query.sort || 'id';
    const order = req.query.order || 'ASC';
    const users = await getUsers(filters, sort, order);
    res.json(users);
  } catch (err) {
    next(err);
  }
};

export const getUserController = async (req, res, next) => {
  try {
    const user = await getUserById(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    next(err);
  }
};
export const updatePasswordController = async (req, res, next) => {
  try {
    const { newPassword } = req.body;
    const updatedUser = await updatePassword(req.user.id, newPassword);
    res.json({ message: 'Password updated successfully', user: updatedUser });
  } catch (err) {
    next(err);
  }
};