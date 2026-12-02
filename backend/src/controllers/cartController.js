import mongoose from 'mongoose';
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';

// Helper to calculate totals
const computeTotals = (cart) => {
  const subtotal = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountPercent = cart.coupon?.discountPercent || 0;
  const discountAmount = (subtotal * discountPercent) / 100;
  const shippingFee = subtotal > 150 || subtotal === 0 ? 0 : 15;
  const total = Math.max(0, subtotal - discountAmount + shippingFee);
  const totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  return {
    subtotal: Number(subtotal.toFixed(2)),
    discountAmount: Number(discountAmount.toFixed(2)),
    shippingFee: Number(shippingFee.toFixed(2)),
    total: Number(total.toFixed(2)),
    totalItems,
  };
};

// @desc    Get current user's private shopping bag
// @route   GET /api/cart
// @access  Private
export const getCart = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = await Cart.create({ user: req.user._id, items: [] });
    }

    const calculations = computeTotals(cart);

    res.status(200).json({
      success: true,
      cart: {
        id: cart._id,
        items: cart.items,
        coupon: cart.coupon,
        ...calculations,
      },
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Add product item to shopping bag
// @route   POST /api/cart
// @access  Private
export const addToCart = async (req, res, next) => {
  try {
    const { productId, size, quantity = 1 } = req.body;

    if (!productId) {
      return res.status(400).json({ success: false, message: 'Please provide productId.' });
    }

    // Resolve product
    let product = null;
    if (mongoose.Types.ObjectId.isValid(productId)) {
      product = await Product.findById(productId);
    }
    if (!product) {
      product = await Product.findOne({ slug: String(productId).toLowerCase() });
    }
    if (!product) {
      return res.status(404).json({ success: false, message: 'Perfume product not found.' });
    }

    // Determine size and price
    const selectedSizeOption = product.sizes?.find((s) => s.label === size || `${s.ml}ml` === size) ||
      product.sizes?.find((s) => s.isDefault) ||
      product.sizes?.[0] || {
        ml: 50,
        label: '50ml',
        flOz: '1.7 fl.oz',
        price: product.price,
      };

    const itemPrice = selectedSizeOption.price || product.price;
    const sizeLabel = selectedSizeOption.label || `${selectedSizeOption.ml}ml`;
    const flOz = selectedSizeOption.flOz || '';

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = await Cart.create({ user: req.user._id, items: [] });
    }

    // Check if this product + size is already in cart
    const existingIndex = cart.items.findIndex(
      (item) => item.product.toString() === product._id.toString() && item.size === sizeLabel
    );

    if (existingIndex > -1) {
      cart.items[existingIndex].quantity += Number(quantity);
    } else {
      cart.items.push({
        product: product._id,
        productId: product.slug || product._id.toString(),
        name: product.name,
        subtitle: product.subtitle,
        price: itemPrice,
        size: sizeLabel,
        flOz,
        image: product.image,
        quantity: Number(quantity),
      });
    }

    await cart.save();
    const calculations = computeTotals(cart);

    res.status(200).json({
      success: true,
      message: `${product.name} (${sizeLabel}) added to Private Bag.`,
      cart: {
        id: cart._id,
        items: cart.items,
        coupon: cart.coupon,
        ...calculations,
      },
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update quantity of an item in shopping bag
// @route   PUT /api/cart/items/:itemId
// @access  Private
export const updateCartItem = async (req, res, next) => {
  try {
    const { itemId } = req.params;
    const { quantity } = req.body;

    if (quantity === undefined || quantity < 0) {
      return res.status(400).json({ success: false, message: 'Please provide valid non-negative quantity.' });
    }

    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      return res.status(404).json({ success: false, message: 'Cart not found.' });
    }

    if (quantity === 0) {
      cart.items = cart.items.filter((item) => item._id.toString() !== itemId);
    } else {
      const item = cart.items.id(itemId);
      if (!item) {
        return res.status(404).json({ success: false, message: 'Item not found in your cart.' });
      }
      item.quantity = Number(quantity);
    }

    await cart.save();
    const calculations = computeTotals(cart);

    res.status(200).json({
      success: true,
      cart: {
        id: cart._id,
        items: cart.items,
        coupon: cart.coupon,
        ...calculations,
      },
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Remove an item from shopping bag
// @route   DELETE /api/cart/items/:itemId
// @access  Private
export const removeFromCart = async (req, res, next) => {
  try {
    const { itemId } = req.params;

    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      return res.status(404).json({ success: false, message: 'Cart not found.' });
    }

    cart.items = cart.items.filter((item) => item._id.toString() !== itemId);
    await cart.save();

    const calculations = computeTotals(cart);

    res.status(200).json({
      success: true,
      message: 'Item removed from bag.',
      cart: {
        id: cart._id,
        items: cart.items,
        coupon: cart.coupon,
        ...calculations,
      },
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Clear all items from shopping bag
// @route   DELETE /api/cart
// @access  Private
export const clearCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if (cart) {
      cart.items = [];
      cart.coupon = { code: null, discountPercent: 0, label: null };
      await cart.save();
    }

    res.status(200).json({
      success: true,
      message: 'Shopping bag cleared.',
      cart: {
        items: [],
        subtotal: 0,
        discountAmount: 0,
        shippingFee: 0,
        total: 0,
        totalItems: 0,
        coupon: null,
      },
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Apply coupon invitation code
// @route   POST /api/cart/coupon
// @access  Private
export const applyCoupon = async (req, res, next) => {
  try {
    const { code } = req.body;
    if (!code) {
      return res.status(400).json({ success: false, message: 'Please provide coupon code.' });
    }

    const cleanCode = code.trim().toUpperCase();
    let couponData = null;

    if (cleanCode === 'PARADISE10') {
      couponData = { code: cleanCode, discountPercent: 10, label: '10% Privée Welcome' };
    } else if (cleanCode === 'MAISONVIP' || cleanCode === 'GOLD20') {
      couponData = { code: cleanCode, discountPercent: 20, label: '20% Connoisseur Privilege' };
    } else {
      return res.status(400).json({
        success: false,
        message: 'Invalid invitation code or expired coupon voucher.',
      });
    }

    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      return res.status(404).json({ success: false, message: 'Cart not found.' });
    }

    cart.coupon = couponData;
    await cart.save();

    const calculations = computeTotals(cart);

    res.status(200).json({
      success: true,
      message: `${couponData.label} applied successfully.`,
      cart: {
        id: cart._id,
        items: cart.items,
        coupon: cart.coupon,
        ...calculations,
      },
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Remove coupon
// @route   DELETE /api/cart/coupon
// @access  Private
export const removeCoupon = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if (cart) {
      cart.coupon = { code: null, discountPercent: 0, label: null };
      await cart.save();
    }

    const calculations = computeTotals(cart || { items: [] });

    res.status(200).json({
      success: true,
      message: 'Coupon removed.',
      cart: {
        items: cart ? cart.items : [],
        coupon: null,
        ...calculations,
      },
    });
  } catch (err) {
    next(err);
  }
};

