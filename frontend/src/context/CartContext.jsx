import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

const CartContext = createContext();

const INITIAL_LOCAL_CART = [
  {
    id: 'lor-de-santal-100',
    productId: 'lor-de-santal',
    name: "L'Or de Santal",
    subtitle: 'Extrait de Parfum',
    price: 245,
    size: '100ml',
    flOz: '3.4 fl.oz',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBEWiug99auXv3m7VvyHa0CCEFPu7NUhaTe2Ko9iMZtjwzaYSWkEPwbLEeZpy0C6AUUZhI01FUBd7Or4e7cNpS42LGBtBpnD9kZCdAeH0mImnKQ2jAAhVtwQ6lCwif6E4wtps7z6t5UnM2g7umckefi3dup6VQBmcJ8lAVCy2daWA-cgiOkuSMz2lE31l4Q4u9fTVUcBhp9VwLWzLKo0SdYyvf6iVJx9Y_HIYR_Ijw',
    quantity: 1,
  },
  {
    id: 'rose-imperiale-75',
    productId: 'rose-imperiale',
    name: 'Rose Impériale',
    subtitle: 'Eau de Parfum',
    price: 210,
    size: '75ml',
    flOz: '2.5 fl.oz',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB31zjNjJLeGOOFPlWRXx5Qn2n1aSSHU4QAnu81LKDDRtK_Q7Sbh-o8fu5UtNebcYwPS-e0MqJ43ekzTdHgNw8K80M7dBNCVE8Hcfr-c2DN_B6fFWEKBKCvhS9mpmZnbVmr_9YkFzia27o0VDL4t4WWxnyvSgK-UIzBIg_c8teAJetE0srQvIsIc-8A7FJuozD2xnyenrUQ9zwjPLF_1pnVIO5_TT0xmHfdw1_Iq1w',
    quantity: 1,
  },
];

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('perfume_paradise_cart');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error loading cart from storage', e);
    }
    return INITIAL_LOCAL_CART;
  });

  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const [coupon, setCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');

  // Sync with backend on mount if user is logged in
  useEffect(() => {
    const syncBackendCart = async () => {
      const token = localStorage.getItem('perfume_paradise_token');
      if (token) {
        try {
          const res = await api.getCart();
          if (res.success && res.cart) {
            if (res.cart.items && res.cart.items.length > 0) {
              setCart(
                res.cart.items.map((i) => ({
                  id: i._id || `${i.productId}-${i.size}`,
                  _backendId: i._id,
                  productId: i.productId,
                  name: i.name,
                  subtitle: i.subtitle,
                  price: i.price,
                  size: i.size,
                  flOz: i.flOz,
                  image: i.image,
                  quantity: i.quantity,
                }))
              );
            }
            if (res.cart.coupon) {
              setCoupon(res.cart.coupon);
            }
          }
        } catch {
          // Keep local cart
        }
      }
    };
    syncBackendCart();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('perfume_paradise_cart', JSON.stringify(cart));
    } catch (e) {
      console.error('Error saving cart to storage', e);
    }
  }, [cart]);

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: '', type: 'success' });
    }, 2800);
  };

  const addToCart = async (product, selectedSize = null, quantity = 1) => {
    const size =
      selectedSize ||
      product.sizes?.find((s) => s.isDefault) ||
      product.sizes?.[0] || { ml: 50, label: '50ml', flOz: '1.7 fl.oz', price: product.price };

    const sizeLabel = size.label || `${size.ml}ml`;
    const cartItemId = `${product.id || product.slug}-${sizeLabel}`;
    const itemPrice = size.price || product.price;

    // Optimistically update frontend state
    setCart((prev) => {
      const existing = prev.find((item) => item.id === cartItemId || (item.productId === product.id && item.size === sizeLabel));
      if (existing) {
        return prev.map((item) =>
          item.id === existing.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          id: cartItemId,
          productId: product.id || product.slug,
          name: product.name,
          subtitle: product.subtitle || 'Eau de Parfum',
          price: itemPrice,
          size: sizeLabel,
          flOz: size.flOz || '',
          image: product.image,
          quantity,
        },
      ];
    });

    showToast(`${product.name} (${sizeLabel}) added to Private Bag`);

    // Synchronize to backend if token present
    const token = localStorage.getItem('perfume_paradise_token');
    if (token) {
      try {
        await api.addToCart(product.slug || product.id, sizeLabel, quantity);
      } catch (err) {
        console.warn('Backend cart sync note:', err.message);
      }
    }
  };

  const updateQuantity = async (cartItemId, newQty) => {
    if (newQty <= 0) {
      removeFromCart(cartItemId);
      return;
    }

    setCart((prev) =>
      prev.map((item) => (item.id === cartItemId ? { ...item, quantity: newQty } : item))
    );

    const token = localStorage.getItem('perfume_paradise_token');
    const targetItem = cart.find((i) => i.id === cartItemId);
    if (token && targetItem?._backendId) {
      try {
        await api.updateCartItem(targetItem._backendId, newQty);
      } catch (err) {
        console.warn('Backend cart update note:', err.message);
      }
    }
  };

  const removeFromCart = async (cartItemId) => {
    const targetItem = cart.find((i) => i.id === cartItemId);
    setCart((prev) => prev.filter((item) => item.id !== cartItemId));
    showToast('Item removed from Bag', 'info');

    const token = localStorage.getItem('perfume_paradise_token');
    if (token && targetItem?._backendId) {
      try {
        await api.removeFromCart(targetItem._backendId);
      } catch (err) {
        console.warn('Backend cart remove note:', err.message);
      }
    }
  };

  const clearCart = async () => {
    setCart([]);
    const token = localStorage.getItem('perfume_paradise_token');
    if (token) {
      try {
        await api.clearCart();
      } catch (err) {
        console.warn('Backend clear cart note:', err.message);
      }
    }
  };

  const applyCoupon = async (code) => {
    const cleanCode = code.trim().toUpperCase();

    // Call backend API if authenticated
    const token = localStorage.getItem('perfume_paradise_token');
    if (token) {
      try {
        const res = await api.applyCoupon(cleanCode);
        if (res.success && res.cart?.coupon) {
          setCoupon(res.cart.coupon);
          setCouponError('');
          showToast(`${res.cart.coupon.label} Applied`);
          return true;
        }
      } catch (err) {
        setCouponError(err.message || 'Invalid coupon code.');
        return false;
      }
    }

    // Local coupon fallback
    if (cleanCode === 'PARADISE10') {
      setCoupon({ code: cleanCode, discountPercent: 10, label: '10% Privée Welcome' });
      setCouponError('');
      showToast('10% VIP Privée Discount Applied');
      return true;
    } else if (cleanCode === 'MAISONVIP' || cleanCode === 'GOLD20') {
      setCoupon({ code: cleanCode, discountPercent: 20, label: '20% Connoisseur Privilege' });
      setCouponError('');
      showToast('20% VIP Connoisseur Privilege Applied');
      return true;
    } else {
      setCouponError('Invalid invitation code or expired coupon.');
      return false;
    }
  };

  const removeCoupon = async () => {
    setCoupon(null);
    setCouponError('');
    const token = localStorage.getItem('perfume_paradise_token');
    if (token) {
      try {
        await api.removeCoupon();
      } catch {}
    }
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountAmount = coupon ? (subtotal * coupon.discountPercent) / 100 : 0;
  const shipping = subtotal > 150 || subtotal === 0 ? 0 : 15;
  const total = Math.max(0, subtotal - discountAmount + shipping);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        subtotal,
        shipping,
        discountAmount,
        total,
        totalItems,
        coupon,
        couponError,
        applyCoupon,
        removeCoupon,
        toast,
        showToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
