import mongoose from 'mongoose';
import Wishlist from '../models/Wishlist.js';
import Product from '../models/Product.js';

// Helper to find a product by ObjectId or slug
const resolveProduct = async (productIdOrSlug) => {
  if (mongoose.Types.ObjectId.isValid(productIdOrSlug)) {
    const p = await Product.findById(productIdOrSlug);
    if (p) return p;
  }
  return await Product.findOne({ slug: String(productIdOrSlug).toLowerCase() });
};

// @desc    Get user's private wishlist
// @route   GET /api/wishlist
// @access  Private
export const getWishlist = async (req, res, next) => {
  try {
    let wishlist = await Wishlist.findOne({ user: req.user._id }).populate('products');

    if (!wishlist) {
      wishlist = await Wishlist.create({ user: req.user._id, products: [] });
    }

    const formattedProducts = wishlist.products.map((p) => {
      const obj = p.toObject();
      obj.id = obj.slug || obj._id.toString();
      return obj;
    });

    res.status(200).json({
      success: true,
      count: formattedProducts.length,
      wishlist: formattedProducts,
      wishlistIds: formattedProducts.map((p) => p.id),
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Toggle product in user's wishlist (Add if absent, remove if present)
// @route   POST /api/wishlist/toggle
// @access  Private
export const toggleWishlist = async (req, res, next) => {
  try {
    const { productId } = req.body;
    if (!productId) {
      return res.status(400).json({ success: false, message: 'Please provide productId.' });
    }

    const product = await resolveProduct(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Perfume product not found.' });
    }

    let wishlist = await Wishlist.findOne({ user: req.user._id });
    if (!wishlist) {
      wishlist = await Wishlist.create({ user: req.user._id, products: [] });
    }

    const exists = wishlist.products.some((id) => id.toString() === product._id.toString());
    let action = '';

    if (exists) {
      wishlist.products = wishlist.products.filter(
        (id) => id.toString() !== product._id.toString()
      );
      action = 'removed';
    } else {
      wishlist.products.push(product._id);
      action = 'added';
    }

    await wishlist.save();
    await wishlist.populate('products');

    const formatted = wishlist.products.map((p) => {
      const obj = p.toObject();
      obj.id = obj.slug || obj._id.toString();
      return obj;
    });

    res.status(200).json({
      success: true,
      action,
      message: action === 'added' ? `${product.name} saved to private wishlist.` : `${product.name} removed from wishlist.`,
      count: formatted.length,
      wishlist: formatted,
      wishlistIds: formatted.map((p) => p.id),
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Remove product from user's wishlist
// @route   DELETE /api/wishlist/:productId
// @access  Private
export const removeFromWishlist = async (req, res, next) => {
  try {
    const { productId } = req.params;

    const product = await resolveProduct(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Perfume product not found.' });
    }

    const wishlist = await Wishlist.findOne({ user: req.user._id });
    if (!wishlist) {
      return res.status(200).json({ success: true, count: 0, wishlist: [] });
    }

    wishlist.products = wishlist.products.filter(
      (id) => id.toString() !== product._id.toString()
    );

    await wishlist.save();
    await wishlist.populate('products');

    const formatted = wishlist.products.map((p) => {
      const obj = p.toObject();
      obj.id = obj.slug || obj._id.toString();
      return obj;
    });

    res.status(200).json({
      success: true,
      message: 'Product removed from private wishlist.',
      count: formatted.length,
      wishlist: formatted,
      wishlistIds: formatted.map((p) => p.id),
    });
  } catch (err) {
    next(err);
  }
};

