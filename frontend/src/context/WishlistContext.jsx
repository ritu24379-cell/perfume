import React, { createContext, useContext, useState, useEffect } from 'react';
import { useCart } from './CartContext';
import { api } from '../services/api';

const WishlistContext = createContext();

const INITIAL_WISHLIST = ['lor-de-santal', 'oud-noir-mystere', 'santal-majestueux'];

export const WishlistProvider = ({ children }) => {
  const { showToast } = useCart();
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('perfume_paradise_wishlist');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error loading wishlist from storage', e);
    }
    return INITIAL_WISHLIST;
  });

  // Sync wishlist with backend if token exists
  useEffect(() => {
    const syncBackendWishlist = async () => {
      const token = localStorage.getItem('perfume_paradise_token');
      if (token) {
        try {
          const res = await api.getWishlist();
          if (res.success && res.wishlistIds) {
            setWishlist(res.wishlistIds);
          }
        } catch {
          // Keep local wishlist
        }
      }
    };
    syncBackendWishlist();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('perfume_paradise_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      console.error('Error saving wishlist to storage', e);
    }
  }, [wishlist]);

  const toggleWishlist = async (productId, productName = 'Fragrance') => {
    const exists = wishlist.includes(productId);

    // Optimistically update frontend state
    setWishlist((prev) => {
      if (exists) {
        showToast(`Removed from Wishlist`, 'info');
        return prev.filter((id) => id !== productId);
      } else {
        showToast(`${productName} saved to Wishlist`);
        return [...prev, productId];
      }
    });

    // Sync to backend if logged in
    const token = localStorage.getItem('perfume_paradise_token');
    if (token) {
      try {
        await api.toggleWishlist(productId);
      } catch (err) {
        console.warn('Backend wishlist sync note:', err.message);
      }
    }
  };

  const isInWishlist = (productId) => wishlist.includes(productId);

  const removeFromWishlist = async (productId) => {
    setWishlist((prev) => prev.filter((id) => id !== productId));
    showToast(`Removed from Wishlist`, 'info');

    const token = localStorage.getItem('perfume_paradise_token');
    if (token) {
      try {
        await api.removeFromWishlist(productId);
      } catch (err) {
        console.warn('Backend wishlist remove note:', err.message);
      }
    }
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        toggleWishlist,
        isInWishlist,
        removeFromWishlist,
        wishlistCount: wishlist.length,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
