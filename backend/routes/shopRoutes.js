import express from 'express';
const router = express.Router();
import {
  createShop,
  getShops,
  getShop,
  updateShop,
  deleteShop
} from '../controllers/shopController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

router.route('/')
  .post(protect, authorize('shop_owner'), createShop)
  .get(getShops);

router.route('/:id')
  .get(getShop)
  .put(protect, authorize('shop_owner'), updateShop)
  .delete(protect, authorize('shop_owner'), deleteShop);

export default router;
