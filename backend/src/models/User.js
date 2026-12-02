import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide client name'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Please provide an email address'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        'Please provide a valid email address',
      ],
    },
    password: {
      type: String,
      required: [true, 'Please provide a password'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false, // Do not return password by default
    },
    role: {
      type: String,
      enum: ['client', 'admin'],
      default: 'client',
    },
    title: {
      type: String,
      default: 'Private Client',
    },
    status: {
      type: String,
      default: 'VIP Connoisseur',
    },
    tier: {
      type: String,
      default: 'Haute Or Prestige Tier',
    },
    loyaltyPoints: {
      type: Number,
      default: 100,
    },
    phone: {
      type: String,
      default: '',
    },
    address: {
      type: String,
      default: '',
    },
    city: {
      type: String,
      default: '',
    },
    postalCode: {
      type: String,
      default: '',
    },
    country: {
      type: String,
      default: '',
    },
    avatar: {
      type: String,
      default: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQlz3M_MKTEZCnJ3gZE9TKWdrRdgSC0leSVJGAULcrVvK1rj9MGuvuuGHGKcJBn4X4yoZquxbZY9cdpaFxWgJsXj3ipLvrKBt_IvFk2xwKZBYTVtFiO3KEmcKyJL_aWsBsehPCQJeTaLEEbJ_Ax7S6OhUNMYPyy5tvUKS9cwgR-K6g2fTAAufb_hFQhqyjpc5ePDm09CTuHrhSYYhztkjmZsVEcztxnLNI1AJ--_Y',
    },
    preferredNotes: {
      type: [String],
      default: ['Mysore Sandalwood', 'Damask Rose'],
    },
  },
  {
    timestamps: true,
  }
);

// Encrypt password using bcrypt before save
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare user password
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.model('User', userSchema);

