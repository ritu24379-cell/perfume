import mongoose from 'mongoose';

const sizeOptionSchema = new mongoose.Schema(
  {
    ml: { type: Number, required: true },
    label: { type: String, required: true },
    flOz: { type: String, default: '' },
    price: { type: Number, required: true },
    isDefault: { type: Boolean, default: false },
    badge: { type: String, default: null },
  },
  { _id: false }
);

const noteSectionSchema = new mongoose.Schema(
  {
    title: { type: String, default: '' },
    notes: { type: String, default: '' },
    desc: { type: String, default: '' },
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: [true, 'Product slug identifier is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    name: {
      type: String,
      required: [true, 'Please provide product name'],
      trim: true,
    },
    subtitle: {
      type: String,
      default: 'Extrait de Parfum',
    },
    concentration: {
      type: String,
      default: '30% Pure Oil Concentration',
    },
    batch: {
      type: String,
      default: 'Batch No. 042/500',
    },
    price: {
      type: Number,
      required: [true, 'Please provide standard product price'],
      min: [0, 'Price must be positive'],
    },
    rating: {
      type: Number,
      default: 4.8,
      min: 1,
      max: 5,
    },
    reviewCount: {
      type: Number,
      default: 0,
    },
    category: {
      type: String,
      enum: ['women', 'men', 'unisex'],
      required: [true, 'Please specify category gender'],
    },
    categoryLabel: {
      type: String,
      default: function () {
        return this.category === 'women'
          ? 'Women'
          : this.category === 'men'
          ? 'Men'
          : 'Unisex';
      },
    },
    olfactoryFamily: {
      type: String,
      enum: ['floral', 'fruity', 'woody', 'fresh', 'rare-ouds'],
      required: [true, 'Please specify olfactory family'],
    },
    olfactoryFamilyLabel: {
      type: String,
      default: function () {
        return this.olfactoryFamily
          ? this.olfactoryFamily.charAt(0).toUpperCase() + this.olfactoryFamily.slice(1)
          : '';
      },
    },
    badge: {
      type: String,
      default: null,
    },
    badgeType: {
      type: String,
      default: null,
    },
    keyNotes: {
      type: String,
      required: [true, 'Please provide key olfactory notes'],
    },
    description: {
      type: String,
      required: [true, 'Please provide an editorial product description'],
    },
    sizes: {
      type: [sizeOptionSchema],
      default: [],
    },
    image: {
      type: String,
      required: [true, 'Please provide primary product flacon image URL'],
    },
    gallery: {
      type: [String],
      default: [],
    },
    pyramid: {
      top: { type: noteSectionSchema, default: () => ({}) },
      heart: { type: noteSectionSchema, default: () => ({}) },
      base: { type: noteSectionSchema, default: () => ({}) },
    },
    inStock: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Add text index for search queries
productSchema.index({
  name: 'text',
  keyNotes: 'text',
  description: 'text',
  subtitle: 'text',
});

export default mongoose.model('Product', productSchema);

