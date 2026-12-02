import express from 'express';
import {
  getWishlist,
  toggleWishlist,
  removeFromWishlist,
} from '../controllers/wishlistController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect); // All wishlist routes require authentication

router.route('/')
  .get(getWishlist);

router.route('/toggle')
  .post(toggleWishlist);

router.route('/:productId')
  .delete(removeFromWishlist);

export default router;

