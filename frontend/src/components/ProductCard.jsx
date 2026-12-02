import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const [isAdding, setIsAdding] = useState(false);

  const isFavorited = isInWishlist(product.id);

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  const handleWishlistClick = (e) => {
    e.stopPropagation();
    toggleWishlist(product.id, product.name);
  };

  const handleQuickAdd = (e) => {
    e.stopPropagation();
    setIsAdding(true);
    addToCart(product);
    setTimeout(() => {
      setIsAdding(false);
    }, 700);
  };

  return (
    <article
      onClick={handleCardClick}
      className="group flex flex-col bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-[0_15px_30px_-10px_rgba(42,24,16,0.1)] transition-all duration-300 p-2.5 sm:p-3 border border-outline-variant/30 cursor-pointer overflow-hidden"
    >
      {/* Media Showcase Container */}
      <div className="relative w-full aspect-[3/4] rounded-lg overflow-hidden bg-surface-container-low mb-2.5">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          loading="lazy"
        />

        {/* Badge */}
        {product.badge && (
          <span
            className={`absolute top-2 left-2 px-2 py-0.5 rounded-full font-label-sm text-[9px] uppercase tracking-wider font-semibold shadow-xs ${
              product.badgeType === 'primary'
                ? 'bg-primary-container text-surface'
                : product.badgeType === 'outline'
                ? 'bg-surface-container-highest/90 text-primary-container backdrop-blur-sm'
                : 'bg-secondary text-surface'
            }`}
          >
            {product.badge}
          </span>
        )}

        {/* Favorite Wishlist Button */}
        <button
          type="button"
          aria-label={isFavorited ? 'Remove from wishlist' : 'Save to wishlist'}
          onClick={handleWishlistClick}
          className={`absolute top-2 right-2 w-8 h-8 rounded-full bg-surface-container-lowest/85 backdrop-blur-md flex items-center justify-center shadow-sm transition-all duration-200 hover:scale-110 ${
            isFavorited ? 'text-red-600' : 'text-primary-container hover:text-secondary'
          }`}
        >
          <span
            className={`material-symbols-outlined text-[17px] ${isFavorited ? 'fill-1' : ''}`}
          >
            favorite
          </span>
        </button>

        {/* Quick Add Button */}
        <button
          type="button"
          aria-label="Add to bag"
          onClick={handleQuickAdd}
          className={`absolute bottom-2 right-2 w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center shadow-md transition-all duration-200 active:scale-90 ${
            isAdding
              ? 'bg-secondary text-surface scale-110'
              : 'bg-primary-container text-surface hover:bg-secondary'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">
            {isAdding ? 'check' : 'add'}
          </span>
        </button>
      </div>

      {/* Product Information */}
      <div className="flex flex-col flex-1 justify-between">
        <div>
          {/* Rating */}
          <div className="flex items-center gap-1 mb-1">
            <span
              className="material-symbols-outlined text-[13px] text-secondary fill-1"
            >
              star
            </span>
            <span className="font-label-sm text-xs text-primary-container font-semibold">
              {product.rating}
            </span>
            <span className="font-body-sm text-[11px] text-outline">
              ({product.reviewCount})
            </span>
          </div>

          {/* Title */}
          <h3 className="font-headline text-base sm:text-lg text-primary-container leading-tight truncate group-hover:text-secondary transition-colors">
            {product.name}
          </h3>

          {/* Subtitle / Concentration */}
          <p className="font-label-sm text-[10px] sm:text-[11px] text-secondary uppercase tracking-wider mb-1">
            {product.subtitle}
          </p>

          {/* Key Notes */}
          <p className="font-body text-[11px] sm:text-xs text-on-surface-variant line-clamp-1 mb-2">
            {product.keyNotes}
          </p>
        </div>

        {/* Price & Volume Footer */}
        <div className="mt-auto flex items-center justify-between pt-1 border-t border-surface-container">
          <span className="font-label-lg text-sm sm:text-base text-primary-container font-bold">
            ${product.price}
          </span>
          <span className="font-label-sm text-[10px] text-outline tracking-wider">
            {product.sizes?.find(s => s.isDefault)?.label || '100ml'}
          </span>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;

