import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'fallback_secret', {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  });
};

// @desc    Register a new client
// @route   POST /api/auth/register
// @access  Public
export const register = async (req, res, next) => {
  try {
    const { name, email, password, phone, preferredNotes, address, city, postalCode, country } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'A client record already exists with this private email address.',
      });
    }

    const user = await User.create({
      name,
      email,
      password,
      phone: phone || '',
      preferredNotes: preferredNotes || ['Mysore Sandalwood', 'Damask Rose'],
      address: address || '',
      city: city || '',
      postalCode: postalCode || '',
      country: country || '',
    });

    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        title: user.title,
        status: user.status,
        tier: user.tier,
        loyaltyPoints: user.loyaltyPoints,
        phone: user.phone,
        address: user.address,
        city: user.city,
        postalCode: user.postalCode,
        country: user.country,
        avatar: user.avatar,
        preferredNotes: user.preferredNotes,
        joinedDate: user.createdAt,
      },
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Authenticate client & get token
// @route   POST /api/auth/login
// @access  Public
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials. No client record found matching this email.',
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials. Passkey code does not match client records.',
      });
    }

    const token = generateToken(user._id);

    res.status(200).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        title: user.title,
        status: user.status,
        tier: user.tier,
        loyaltyPoints: user.loyaltyPoints,
        phone: user.phone,
        address: user.address,
        city: user.city,
        postalCode: user.postalCode,
        country: user.country,
        avatar: user.avatar,
        preferredNotes: user.preferredNotes,
        joinedDate: user.createdAt,
      },
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get current authenticated client
// @route   GET /api/auth/me
// @access  Private
export const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'Client not found' });
    }

    res.status(200).json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        title: user.title,
        status: user.status,
        tier: user.tier,
        loyaltyPoints: user.loyaltyPoints,
        phone: user.phone,
        address: user.address,
        city: user.city,
        postalCode: user.postalCode,
        country: user.country,
        avatar: user.avatar,
        preferredNotes: user.preferredNotes,
        joinedDate: user.createdAt,
      },
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update client profile details
// @route   PUT /api/auth/profile
// @access  Private
export const updateProfile = async (req, res, next) => {
  try {
    const fieldsToUpdate = {};
    const allowed = ['name', 'phone', 'address', 'city', 'postalCode', 'country', 'avatar', 'preferredNotes'];

    allowed.forEach((field) => {
      if (req.body[field] !== undefined) {
        fieldsToUpdate[field] = req.body[field];
      }
    });

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { $set: fieldsToUpdate },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Client profile successfully updated.',
      user: {
        id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
        title: updatedUser.title,
        status: updatedUser.status,
        tier: updatedUser.tier,
        loyaltyPoints: updatedUser.loyaltyPoints,
        phone: updatedUser.phone,
        address: updatedUser.address,
        city: updatedUser.city,
        postalCode: updatedUser.postalCode,
        country: updatedUser.country,
        avatar: updatedUser.avatar,
        preferredNotes: updatedUser.preferredNotes,
        joinedDate: updatedUser.createdAt,
      },
    });
  } catch (err) {
    next(err);
  }
};

