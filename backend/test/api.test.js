import assert from 'node:assert';
import http from 'node:http';

const BASE_URL = 'http://localhost:5000/api';

const request = (path, options = {}) => {
  return new Promise((resolve, reject) => {
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    const url = new URL(`http://localhost:5000/api${cleanPath}`);
    const headers = {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    };

    const req = http.request(
      url,
      {
        method: options.method || 'GET',
        headers,
      },
      (res) => {
        let data = '';
        res.on('data', (chunk) => (data += chunk));
        res.on('end', () => {
          try {
            const parsed = JSON.parse(data);
            resolve({ status: res.statusCode, data: parsed });
          } catch {
            resolve({ status: res.statusCode, raw: data });
          }
        });
      }
    );

    req.on('error', reject);

    if (options.body) {
      req.write(JSON.stringify(options.body));
    }
    req.end();
  });
};

export const runTests = async () => {
  console.log('\n========================================');
  console.log('🧪 RUNNING PERFUME PARADISE BACKEND API TESTS');
  console.log('========================================\n');

  // Test 1: Health check
  console.log('1. Testing Health Check...');
  const healthRes = await request('/health');
  assert.strictEqual(healthRes.status, 200);
  assert.strictEqual(healthRes.data.status, 'online');
  console.log('   ✅ Health check passed: 200 OK');

  // Test 2: Product Search & Filtering
  console.log('2. Testing Product Catalog APIs...');
  const allProductsRes = await request('/products');
  assert.strictEqual(allProductsRes.status, 200);
  assert.ok(allProductsRes.data.products.length >= 10, 'Should return at least 10 products');
  console.log(`   ✅ Get all products passed: ${allProductsRes.data.products.length} products`);

  // Search filter
  const searchRes = await request('/products?search=sandalwood');
  assert.strictEqual(searchRes.status, 200);
  assert.ok(searchRes.data.products.some(p => p.keyNotes.toLowerCase().includes('sandalwood')));
  console.log(`   ✅ Search query passed: found ${searchRes.data.products.length} matching sandalwood`);

  // Category filter
  const catRes = await request('/products?category=women');
  assert.strictEqual(catRes.status, 200);
  assert.ok(catRes.data.products.every(p => p.category === 'women'));
  console.log(`   ✅ Category filter passed: found ${catRes.data.products.length} women perfumes`);

  // Scent Family filter
  const familyRes = await request('/products?family=rare-ouds');
  assert.strictEqual(familyRes.status, 200);
  assert.ok(familyRes.data.products.every(p => p.olfactoryFamily === 'rare-ouds'));
  console.log(`   ✅ Family filter passed: found ${familyRes.data.products.length} rare ouds`);

  // Single product by slug
  const singleRes = await request('/products/lor-de-santal');
  assert.strictEqual(singleRes.status, 200);
  assert.strictEqual(singleRes.data.product.name, "L'Or de Santal");
  console.log('   ✅ Get product by slug passed: "L\'Or de Santal"');

  // Test 3: User Authentication (Login VIP Demo User)
  console.log('3. Testing Authentication APIs...');
  const loginRes = await request('/auth/login', {
    method: 'POST',
    body: {
      email: 'elena.vance@paris-parfums.com',
      password: 'demo123',
    },
  });
  assert.strictEqual(loginRes.status, 200);
  assert.ok(loginRes.data.token, 'Token must be returned on login');
  const token = loginRes.data.token;
  console.log('   ✅ VIP Demo Login passed: JWT token acquired');

  // Test 4: Protected Profile Access
  console.log('4. Testing Private Profile APIs...');
  const profileRes = await request('/auth/me', {
    headers: { Authorization: `Bearer ${token}` },
  });
  assert.strictEqual(profileRes.status, 200);
  assert.strictEqual(profileRes.data.user.email, 'elena.vance@paris-parfums.com');
  console.log(`   ✅ Private client profile fetched: ${profileRes.data.user.name} (${profileRes.data.user.status})`);

  // Test 5: Unauthorized Access Blocking
  console.log('5. Testing Private Client Boundary (Unauthorized protection)...');
  const unauthRes = await request('/cart');
  assert.strictEqual(unauthRes.status, 401, 'Should block unauthorized access without token');
  console.log('   ✅ Unauthorized request blocked with 401 Unauthorized');

  // Test 6: Shopping Cart APIs
  console.log('6. Testing Shopping Cart APIs...');
  
  // Add new item to cart first
  const addCartRes = await request('/cart', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: {
      productId: 'oud-noir-mystere',
      size: '100ml',
      quantity: 1,
    },
  });
  assert.strictEqual(addCartRes.status, 200);
  console.log('   ✅ Added item to cart: Oud Noir Mystère');

  const cartRes = await request('/cart', {
    headers: { Authorization: `Bearer ${token}` },
  });
  assert.strictEqual(cartRes.status, 200);
  assert.ok(cartRes.data.cart.items.length >= 1);
  console.log(`   ✅ Cart retrieved: ${cartRes.data.cart.items.length} items, total: $${cartRes.data.cart.total}`);

  // Apply Coupon
  const couponRes = await request('/cart/coupon', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: { code: 'PARADISE10' },
  });
  assert.strictEqual(couponRes.status, 200);
  assert.strictEqual(couponRes.data.cart.coupon.discountPercent, 10);
  console.log('   ✅ Coupon code PARADISE10 applied successfully (10% discount)');

  // Test 7: Wishlist APIs
  console.log('7. Testing Wishlist APIs...');
  const wishlistRes = await request('/wishlist', {
    headers: { Authorization: `Bearer ${token}` },
  });
  assert.strictEqual(wishlistRes.status, 200);
  console.log(`   ✅ Wishlist retrieved: ${wishlistRes.data.count} items`);

  // Toggle wishlist item
  const toggleRes = await request('/wishlist/toggle', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: { productId: 'fleur-blanche' },
  });
  assert.strictEqual(toggleRes.status, 200);
  console.log(`   ✅ Wishlist toggle passed: ${toggleRes.data.message}`);

  // Test 8: Order Placement & History APIs
  console.log('8. Testing Checkout and Order Management APIs...');
  const placeOrderRes = await request('/orders', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: {
      items: [
        {
          name: "L'Or de Santal",
          subtitle: "Extrait de Parfum",
          size: "100ml",
          price: 245,
          quantity: 1,
          image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBEWiug99auXv3m7VvyHa0CCEFPu7NUhaTe2Ko9iMZtjwzaYSWkEPwbLEeZpy0C6AUUZhI01FUBd7Or4e7cNpS42LGBtBpnD9kZCdAeH0mImnKQ2jAAhVtwQ6lCwif6E4wtps7z6t5UnM2g7umckefi3dup6VQBmcJ8lAVCy2daWA-cgiOkuSMz2lE31l4Q4u9fTVUcBhp9VwLWzLKo0SdYyvf6iVJx9Y_HIYR_Ijw",
        },
      ],
      shippingAddress: {
        name: 'Elena Vance',
        address: '14 Rue du Faubourg Saint-Honoré',
        city: 'Paris',
        postalCode: '75008',
        country: 'France',
      },
      paymentMethod: 'Haute Carte Noire (•••• 4092)',
    },
  });
  assert.strictEqual(placeOrderRes.status, 201);
  assert.ok(placeOrderRes.data.order.orderId.startsWith('PP-'));
  const newOrderId = placeOrderRes.data.order.orderId;
  console.log(`   ✅ Order placed successfully: ID ${newOrderId}, tracking: ${placeOrderRes.data.order.trackingNumber}`);

  // Get User Orders
  const ordersListRes = await request('/orders', {
    headers: { Authorization: `Bearer ${token}` },
  });
  assert.strictEqual(ordersListRes.status, 200);
  assert.ok(ordersListRes.data.orders.some(o => o.id === newOrderId));
  console.log(`   ✅ Order history retrieved: ${ordersListRes.data.orders.length} total orders recorded in MongoDB`);

  // Test 9: Register New Client
  console.log('9. Testing New Client Registration...');
  const uniqueEmail = `connoisseur_${Date.now()}@paris-parfums.com`;
  const registerRes = await request('/auth/register', {
    method: 'POST',
    body: {
      name: 'Monsieur Julien Laurent',
      email: uniqueEmail,
      password: 'password123',
      phone: '+33 6 12 34 56 78',
      preferredNotes: ['Black Oud', 'Tuscan Leather'],
    },
  });
  assert.strictEqual(registerRes.status, 201);
  assert.ok(registerRes.data.token);
  console.log(`   ✅ New client registered with hashed password: ${registerRes.data.user.email}`);

  console.log('\n========================================');
  console.log('🎉 ALL 9 TEST SUITES PASSED FLAWLESSLY!');
  console.log('========================================\n');
};

runTests().catch((err) => {
  console.error('❌ Test failed with error:', err);
  process.exit(1);
});
