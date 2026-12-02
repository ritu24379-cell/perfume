import Order from '../models/Order.js';
import Cart from '../models/Cart.js';

// @desc    Place a new customer order
// @route   POST /api/orders
// @access  Private
export const createOrder = async (req, res, next) => {
  try {
    const { items, shippingAddress, paymentMethod, giftMessage, subtotal, discountAmount, shippingFee, total } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Cannot place order without any fragrance items.',
      });
    }

    if (!shippingAddress || !shippingAddress.address || !shippingAddress.city || !shippingAddress.country) {
      return res.status(400).json({
        success: false,
        message: 'Please provide complete delivery destination details.',
      });
    }

    // Generate unique order ID and courier tracking number
    const year = new Date().getFullYear();
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderId = `PP-${year}-${randomSuffix}`;
    const trackingNumber = `FR-PARIS-${Math.floor(100000 + Math.random() * 900000)}`;

    const computedSubtotal = subtotal !== undefined
      ? subtotal
      : items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const computedShipping = shippingFee !== undefined
      ? shippingFee
      : computedSubtotal > 150 ? 0 : 15;

    const computedTotal = total !== undefined
      ? total
      : Math.max(0, computedSubtotal - (discountAmount || 0) + computedShipping);

    const order = await Order.create({
      orderId,
      user: req.user._id,
      items,
      subtotal: Number(computedSubtotal.toFixed(2)),
      discountAmount: Number((discountAmount || 0).toFixed(2)),
      shippingFee: Number(computedShipping.toFixed(2)),
      total: Number(computedTotal.toFixed(2)),
      shippingAddress: {
        name: shippingAddress.name || req.user.name,
        address: shippingAddress.address,
        city: shippingAddress.city,
        postalCode: shippingAddress.postalCode || '',
        country: shippingAddress.country,
        phone: shippingAddress.phone || req.user.phone || '',
      },
      paymentMethod: paymentMethod || 'Haute Carte Noire (•••• 4092)',
      paymentStatus: 'Paid',
      status: 'In Transit',
      statusColor: 'text-amber-800 bg-amber-50 border-amber-200',
      carrier: 'Maison White Glove Express',
      trackingNumber,
      giftMessage: giftMessage || '',
    });

    // Clear user's active shopping cart after successful order creation
    await Cart.findOneAndUpdate(
      { user: req.user._id },
      { $set: { items: [], coupon: { code: null, discountPercent: 0, label: null } } }
    );

    res.status(201).json({
      success: true,
      message: 'Private salon order placed successfully.',
      order,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all orders for the current authenticated client
// @route   GET /api/orders
// @access  Private
export const getUserOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });

    const formatted = orders.map((ord) => ({
      id: ord.orderId,
      _id: ord._id,
      date: new Date(ord.createdAt).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      status: ord.status,
      statusColor: ord.statusColor,
      carrier: ord.carrier,
      trackingNumber: ord.trackingNumber,
      total: ord.total,
      subtotal: ord.subtotal,
      shippingFee: ord.shippingFee,
      discountAmount: ord.discountAmount,
      items: ord.items,
      shippingAddress: ord.shippingAddress,
      paymentMethod: ord.paymentMethod,
      giftMessage: ord.giftMessage,
    }));

    res.status(200).json({
      success: true,
      count: formatted.length,
      orders: formatted,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get order details by orderId or MongoDB ObjectId
// @route   GET /api/orders/:idOrOrderId
// @access  Private
export const getOrderById = async (req, res, next) => {
  try {
    const { idOrOrderId } = req.params;

    let order = null;
    if (idOrOrderId.startsWith('PP-')) {
      order = await Order.findOne({ orderId: idOrOrderId });
    } else {
      order = await Order.findById(idOrOrderId);
    }

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order archive not found.' });
    }

    // Ensure user owns this order (or is admin)
    if (order.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. You are only authorized to view your own private salon orders.',
      });
    }

    res.status(200).json({
      success: true,
      order: {
        id: order.orderId,
        _id: order._id,
        date: new Date(order.createdAt).toLocaleDateString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        }),
        status: order.status,
        statusColor: order.statusColor,
        carrier: order.carrier,
        trackingNumber: order.trackingNumber,
        total: order.total,
        subtotal: order.subtotal,
        shippingFee: order.shippingFee,
        discountAmount: order.discountAmount,
        items: order.items,
        shippingAddress: order.shippingAddress,
        paymentMethod: order.paymentMethod,
        giftMessage: order.giftMessage,
      },
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update order delivery status (Admin only)
// @route   PUT /api/orders/:idOrOrderId/status
// @access  Private/Admin
export const updateOrderStatus = async (req, res, next) => {
  try {
    const { idOrOrderId } = req.params;
    const { status } = req.body;

    const allowed = ['In Preparation', 'In Transit', 'Delivered', 'Cancelled'];
    if (!allowed.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Must be one of: ${allowed.join(', ')}`,
      });
    }

    let statusColor = 'text-amber-800 bg-amber-50 border-amber-200';
    if (status === 'Delivered') {
      statusColor = 'text-emerald-700 bg-emerald-50 border-emerald-200';
    } else if (status === 'Cancelled') {
      statusColor = 'text-red-700 bg-red-50 border-red-200';
    } else if (status === 'In Preparation') {
      statusColor = 'text-blue-700 bg-blue-50 border-blue-200';
    }

    const query = idOrOrderId.startsWith('PP-') ? { orderId: idOrOrderId } : { _id: idOrOrderId };
    const order = await Order.findOneAndUpdate(
      query,
      { $set: { status, statusColor } },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }

    res.status(200).json({
      success: true,
      message: `Order status updated to '${status}'.`,
      order,
    });
  } catch (err) {
    next(err);
  }
};

