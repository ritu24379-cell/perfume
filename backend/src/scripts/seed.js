import dotenv from 'dotenv';
import { connectDB, closeDB } from '../config/db.js';
import User from '../models/User.js';
import Product from '../models/Product.js';
import Wishlist from '../models/Wishlist.js';
import Cart from '../models/Cart.js';
import Order from '../models/Order.js';
import { SEED_PRODUCTS } from '../data/seedData.js';

dotenv.config();

export const seedDatabase = async () => {
  console.log('[Seed] Starting Haute Parfumerie database population...');

  // Clear existing collections
  await Product.deleteMany({});
  await User.deleteMany({});
  await Wishlist.deleteMany({});
  await Cart.deleteMany({});
  await Order.deleteMany({});
  console.log('[Seed] Existing collections cleared.');

  // 1. Seed Products
  const createdProducts = await Product.insertMany(SEED_PRODUCTS);
  console.log(`[Seed] Successfully inserted ${createdProducts.length} perfume creations.`);

  // 2. Seed Admin User
  const adminUser = await User.create({
    name: 'Maison Atelier Administrator',
    email: 'admin@perfumeparadise.com',
    password: 'admin123',
    role: 'admin',
    title: 'Directeur de Maison',
    status: 'Master Nose & Curator',
    tier: 'Haute Administration',
    loyaltyPoints: 10000,
  });
  console.log(`[Seed] Admin user created: ${adminUser.email}`);

  // 3. Seed VIP Connoisseur Client
  const vipUser = await User.create({
    name: 'Elena Vance',
    email: 'elena.vance@paris-parfums.com',
    password: 'demo123',
    role: 'client',
    title: 'Private Client',
    status: 'VIP Connoisseur',
    tier: 'Haute Or Prestige Tier',
    loyaltyPoints: 1450,
    phone: '+33 1 42 68 55 00',
    address: '14 Rue du Faubourg Saint-Honoré',
    city: 'Paris',
    postalCode: '75008',
    country: 'France',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQlz3M_MKTEZCnJ3gZE9TKWdrRdgSC0leSVJGAULcrVvK1rj9MGuvuuGHGKcJBn4X4yoZquxbZY9cdpaFxWgJsXj3ipLvrKBt_IvFk2xwKZBYTVtFiO3KEmcKyJL_aWsBsehPCQJeTaLEEbJ_Ax7S6OhUNMYPyy5tvUKS9cwgR-K6g2fTAAufb_hFQhqyjpc5ePDm09CTuHrhSYYhztkjmZsVEcztxnLNI1AJ--_Y',
    preferredNotes: ['Mysore Sandalwood', 'Damask Rose', 'Ambergris'],
  });
  console.log(`[Seed] VIP client created: ${vipUser.email}`);

  // 4. Seed Wishlist for VIP User
  const wishlistedProducts = createdProducts.filter((p) =>
    ['lor-de-santal', 'oud-noir-mystere', 'santal-majestueux'].includes(p.slug)
  );

  await Wishlist.create({
    user: vipUser._id,
    products: wishlistedProducts.map((p) => p._id),
  });
  console.log(`[Seed] Seeded 3 wishlisted creations for ${vipUser.name}.`);

  // 5. Seed Cart for VIP User
  const p1 = createdProducts.find((p) => p.slug === 'lor-de-santal');
  const p2 = createdProducts.find((p) => p.slug === 'rose-imperiale');

  await Cart.create({
    user: vipUser._id,
    items: [
      {
        product: p1._id,
        productId: p1.slug,
        name: p1.name,
        subtitle: p1.subtitle,
        price: 245,
        size: '100ml',
        flOz: '3.4 fl.oz',
        image: p1.image,
        quantity: 1,
      },
      {
        product: p2._id,
        productId: p2.slug,
        name: p2.name,
        subtitle: p2.subtitle,
        price: 210,
        size: '75ml',
        flOz: '2.5 fl.oz',
        image: p2.image,
        quantity: 1,
      },
    ],
  });
  console.log(`[Seed] Seeded active shopping bag items for ${vipUser.name}.`);

  // 6. Seed Past Orders for VIP User
  const p3 = createdProducts.find((p) => p.slug === 'oud-noir-mystere');

  await Order.create([
    {
      orderId: 'PP-2026-9041',
      user: vipUser._id,
      items: [
        {
          product: p1._id,
          name: p1.name,
          subtitle: p1.subtitle,
          size: '100ml',
          price: 245,
          quantity: 1,
          image: p1.image,
        },
        {
          product: createdProducts.find((p) => p.slug === 'santal-majestueux')._id,
          name: 'Santal Majestueux',
          subtitle: 'Extrait de Parfum',
          size: '100ml',
          price: 260,
          quantity: 1,
          image: createdProducts.find((p) => p.slug === 'santal-majestueux').image,
        },
      ],
      subtotal: 505.0,
      discountAmount: 0,
      shippingFee: 0,
      total: 505.0,
      shippingAddress: {
        name: 'Elena Vance',
        address: '14 Rue du Faubourg Saint-Honoré',
        city: 'Paris',
        postalCode: '75008',
        country: 'France',
        phone: '+33 1 42 68 55 00',
      },
      paymentMethod: 'Haute Carte Noire (Ending in •••• 4092)',
      paymentStatus: 'Paid',
      status: 'Delivered',
      statusColor: 'text-emerald-700 bg-emerald-50 border-emerald-200',
      carrier: 'Maison Private Courier Concierge',
      trackingNumber: 'FR-PARIS-883921',
      giftMessage: 'With warmest regards from the Paris Atelier.',
    },
    {
      orderId: 'PP-2026-8812',
      user: vipUser._id,
      items: [
        {
          product: p3._id,
          name: p3.name,
          subtitle: p3.subtitle,
          size: '100ml',
          price: 290,
          quantity: 1,
          image: p3.image,
        },
      ],
      subtotal: 290.0,
      discountAmount: 0,
      shippingFee: 0,
      total: 290.0,
      shippingAddress: {
        name: 'Elena Vance',
        address: '14 Rue du Faubourg Saint-Honoré',
        city: 'Paris',
        postalCode: '75008',
        country: 'France',
        phone: '+33 1 42 68 55 00',
      },
      paymentMethod: 'Apple Pay',
      paymentStatus: 'Paid',
      status: 'Delivered',
      statusColor: 'text-emerald-700 bg-emerald-50 border-emerald-200',
      carrier: 'Maison White Glove Express',
      trackingNumber: 'FR-PARIS-765012',
    },
  ]);
  console.log(`[Seed] Seeded historical orders for ${vipUser.name}.`);

  console.log('[Seed] Database population completed successfully.');
};

// Execute if run directly
if (process.argv[1]?.endsWith('seed.js')) {
  (async () => {
    try {
      await connectDB();
      await seedDatabase();
      await closeDB();
      process.exit(0);
    } catch (err) {
      console.error('[Seed] Error during seeding:', err);
      process.exit(1);
    }
  })();
}

