import mongoose from 'mongoose';
import Product from '../models/Product.js';

// @desc    Get all perfume products with search, category filtering & sorting
// @route   GET /api/products
// @access  Public
export const getProducts = async (req, res, next) => {
  try {
    const { search, category, family, minPrice, maxPrice, sort, inStock, page = 1, limit = 50 } = req.query;

    const filter = {};

    // 1. Text Search (search across name, keyNotes, olfactoryFamily, category, description)
    if (search && search.trim()) {
      const q = search.trim();
      const regex = new RegExp(q, 'i');
      filter.$or = [
        { name: regex },
        { keyNotes: regex },
        { olfactoryFamily: regex },
        { category: regex },
        { description: regex },
        { subtitle: regex },
      ];
    }

    // 2. Gender / Collection Filter
    if (category && category !== 'all') {
      filter.category = category.toLowerCase();
    }

    // 3. Olfactory Family Filter
    if (family && family !== 'all') {
      filter.olfactoryFamily = family.toLowerCase();
    }

    // 4. Price Range Filter
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    // 5. In Stock Filter
    if (inStock !== undefined) {
      filter.inStock = inStock === 'true';
    }

    // 6. Sorting
    let sortQuery = { createdAt: -1 };
    if (sort === 'price-asc') {
      sortQuery = { price: 1 };
    } else if (sort === 'price-desc') {
      sortQuery = { price: -1 };
    } else if (sort === 'rating') {
      sortQuery = { rating: -1, reviewCount: -1 };
    } else if (sort === 'name') {
      sortQuery = { name: 1 };
    }

    // Pagination
    const pageNum = Math.max(1, parseInt(page, 10));
    const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10)));
    const skip = (pageNum - 1) * limitNum;

    const total = await Product.countDocuments(filter);
    const products = await Product.find(filter)
      .sort(sortQuery)
      .skip(skip)
      .limit(limitNum);

    // Format products so they match frontend expectations
    const formatted = products.map((p) => {
      const obj = p.toObject();
      obj.id = obj.slug || obj._id.toString();
      return obj;
    });

    res.status(200).json({
      success: true,
      count: formatted.length,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
      products: formatted,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single perfume product by ID or slug
// @route   GET /api/products/:idOrSlug
// @access  Public
export const getProductByIdOrSlug = async (req, res, next) => {
  try {
    const { idOrSlug } = req.params;

    let product = null;

    if (mongoose.Types.ObjectId.isValid(idOrSlug)) {
      product = await Product.findById(idOrSlug);
    }

    if (!product) {
      product = await Product.findOne({ slug: idOrSlug.toLowerCase() });
    }

    if (!product) {
      return res.status(404).json({
        success: false,
        message: `Perfume creation not found with identifier: '${idOrSlug}'`,
      });
    }

    const obj = product.toObject();
    obj.id = obj.slug || obj._id.toString();

    res.status(200).json({
      success: true,
      product: obj,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Create new perfume product
// @route   POST /api/products
// @access  Private/Admin
export const createProduct = async (req, res, next) => {
  try {
    const product = await Product.create(req.body);
    const obj = product.toObject();
    obj.id = obj.slug || obj._id.toString();

    res.status(201).json({
      success: true,
      message: 'Product created successfully.',
      product: obj,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update perfume product
// @route   PUT /api/products/:id
// @access  Private/Admin
export const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    let product = null;
    if (mongoose.Types.ObjectId.isValid(id)) {
      product = await Product.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    } else {
      product = await Product.findOneAndUpdate({ slug: id.toLowerCase() }, req.body, { new: true, runValidators: true });
    }

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    const obj = product.toObject();
    obj.id = obj.slug || obj._id.toString();

    res.status(200).json({
      success: true,
      message: 'Product updated successfully.',
      product: obj,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete perfume product
// @route   DELETE /api/products/:id
// @access  Private/Admin
export const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    let product = null;
    if (mongoose.Types.ObjectId.isValid(id)) {
      product = await Product.findByIdAndDelete(id);
    } else {
      product = await Product.findOneAndDelete({ slug: id.toLowerCase() });
    }

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    res.status(200).json({
      success: true,
      message: 'Product creation deleted successfully.',
    });
  } catch (err) {
    next(err);
  }
};

