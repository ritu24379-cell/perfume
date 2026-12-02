import React from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart, showToast } = useCart();

  const wishlistedProducts = PRODUCTS.filter(p => wishlist.includes(p.id));

  const handleAddAllToCart = () => {
    wishlistedProducts.forEach(product => {
      addToCart(product);
    });
    showToast(`All ${wishlistedProducts.length} elixirs added to Private Bag`);
  };

  return (
    <div className="flex flex-col w-full pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Editorial Header */}
      <div className="pt-6 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-surface-container-high">
        <div>
          <span className="font-label-sm text-xs text-secondary tracking-widest uppercase font-semibold">
            Personal Curations
          </span>
          <h1 className="font-headline text-3xl sm:text-4xl text-primary-container mt-1">
            Private Wishlist
          </h1>
          <p className="font-body text-xs sm:text-sm text-on-surface-variant mt-1">
            Your reserved collection of dream elixirs, waiting for your private salon order.
          </p>
        </div>

        {wishlistedProducts.length > 0 && (
          <div className="flex items-center gap-3">
            <button
              onClick={handleAddAllToCart}
              className="px-5 py-2.5 rounded-xl bg-primary-container text-surface hover:bg-secondary font-label-md text-xs uppercase tracking-wider transition-all shadow-sm flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]">local_mall</span>
              <span>Move All to Bag</span>
            </button>
          </div>
        )}
      </div>

      {/* Content */}
      {wishlistedProducts.length > 0 ? (
        <div className="mt-8 space-y-6">
          <div className="flex items-center justify-between text-xs text-outline">
            <span>{wishlistedProducts.length} Fragrance{wishlistedProducts.length > 1 ? 's' : ''} Saved</span>
            <span className="hidden sm:inline">Complimentary shipping applied automatically when transferred to Bag</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
            {wishlistedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      ) : (
        <div className="py-24 text-center space-y-4 max-w-md mx-auto">
          <div className="w-16 h-16 rounded-full bg-surface-container-low flex items-center justify-center mx-auto text-secondary">
            <span className="material-symbols-outlined text-3xl">favorite_border</span>
          </div>
          <h2 className="font-headline text-2xl text-primary-container">
            Your Wishlist is Empty
          </h2>
          <p className="text-sm text-outline leading-relaxed">
            You haven't saved any creations to your private registry yet. Explore our handcrafted extraits and save your favorites.
          </p>
          <div className="pt-2">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-primary-container text-surface hover:bg-secondary font-label-md text-xs uppercase tracking-wider transition-all shadow-md"
            >
              <span>Explore Collection</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Wishlist;

