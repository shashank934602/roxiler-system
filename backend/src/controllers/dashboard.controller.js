import { getAdminDashboard, getOwnerStoreWithRatings } from '../services/dashboard.service.js';

// Admin dashboard
export const adminDashboardController = async (req, res, next) => {
  try {
    const data = await getAdminDashboard();
    res.json(data);
  } catch (err) {
    next(err);
  }
};

// dashboard.controller.js


export const ownerDashboardController = async (req, res, next) => {
  try {
    const owner_id = req.user.id;
    const data = await getOwnerStoreWithRatings(owner_id);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

