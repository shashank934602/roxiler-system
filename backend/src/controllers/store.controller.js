import {
  createStore,
  getStores,
  getStoreById,
  updateStore,
  deleteStore
} from '../services/store.service.js';

export const createStoreController = async (req, res, next) => {
  try {
    const store = await createStore(req.body);
    res.status(201).json(store);
  } catch (err) {
    next(err);
  }
};

export const getStoresController = async (req, res, next) => {
  try {
    const stores = await getStores({
      searchName: req.query.name,
      searchAddress: req.query.address,
      sort: req.query.sort,
      order: req.query.order,
      userId: req.user?.id
    });
    res.json(stores);
  } catch (err) {
    next(err);
  }
};

export const getStoreController = async (req, res, next) => {
  try {
    const store = await getStoreById(req.params.id);
    if (!store) return res.status(404).json({ error: 'Store not found' });
    res.json(store);
  } catch (err) {
    next(err);
  }
};

export const updateStoreController = async (req, res, next) => {
  try {
    const store = await updateStore(req.params.id, req.body);
    res.json(store);
  } catch (err) {
    next(err);
  }
};

export const deleteStoreController = async (req, res, next) => {
  try {
    const result = await deleteStore(req.params.id);
    res.json(result);
  } catch (err) {
    next(err);
  }
};
