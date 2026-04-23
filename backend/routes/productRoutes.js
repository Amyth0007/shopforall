import express from 'express';
const router = express.Router();
import {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct
} from '../controllers/productController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

router.route('/')
  .post(protect, authorize('shop_owner'), createProduct)
  .get(getProducts);

router.route('/:id')
  .get(getProduct)
  .put(protect, authorize('shop_owner'), updateProduct)
  .delete(protect, authorize('shop_owner'), deleteProduct);

export default router;
