import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';
import { api } from '../services/api';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const initialProduct = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];
  const [product, setProduct] = useState(initialProduct);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(
    initialProduct.sizes?.find(s => s.isDefault) || initialProduct.sizes?.[0] || { ml: 100, label: '100ml', flOz: '3.4 fl.oz', price: initialProduct.price }
  );
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);

  // Fetch product from backend API if available
  useEffect(() => {
    let isMounted = true;
    api.getProduct(id)
      .then((res) => {
        if (isMounted && res.success && res.product) {
          setProduct(res.product);
          const defSize = res.product.sizes?.find((s) => s.isDefault) || res.product.sizes?.[0];
          if (defSize) setSelectedSize(defSize);
        }
      })
      .catch((err) => {
        console.warn('Using local product detail:', err.message);
      });
    return () => {
      isMounted = false;
    };
  }, [id]);

  // Update selected size when product changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveImageIndex(0);
    const defSize = product.sizes?.find(s => s.isDefault) || product.sizes?.[0];
    if (defSize) setSelectedSize(defSize);
    setQuantity(1);
  }, [id, product.id]);

  const currentPrice = selectedSize.price || product.price;
  const isFavorited = isInWishlist(product.id);

  const handleAddToCart = () => {
    setIsAdding(true);
    addToCart(product, selectedSize, quantity);
    setTimeout(() => {
      setIsAdding(false);
    }, 800);
  };

  // Related products
  const relatedProducts = PRODUCTS.filter(p => p.id !== product.id && (p.category === product.category || p.olfactoryFamily === product.olfactoryFamily)).slice(0, 4);

  return (
    <div className="flex flex-col w-full pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="pt-4 pb-4 flex items-center space-x-2 text-xs text-on-surface-variant font-label-md overflow-x-auto whitespace-nowrap">
        <Link to="/" className="hover:text-secondary transition-colors">Home</Link>
        <span className="material-symbols-outlined text-[13px] text-outline">chevron_right</span>
        <Link to="/shop" className="hover:text-secondary transition-colors">Catalogue</Link>
        <span className="material-symbols-outlined text-[13px] text-outline">chevron_right</span>
        <Link to={`/shop?category=${product.category}`} className="hover:text-secondary transition-colors capitalize">
          {product.categoryLabel}
        </Link>
        <span className="material-symbols-outlined text-[13px] text-outline">chevron_right</span>
        <span className="text-primary-container font-semibold truncate">{product.name}</span>
      </nav>

      {/* Main Two-Column Showcase (Gallery + Details) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mt-2">
        
        {/* Left Column: Image Carousel Showcase */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden bg-surface-container-low shadow-md border border-outline-variant/30">
            <img
              src={product.gallery?.[activeImageIndex] || product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-all duration-500"
            />

            {/* Privilege Badge */}
            <div className="absolute top-4 left-4 bg-surface-container-lowest/90 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-sm border border-secondary-gold/20">
              <span className="font-label-sm text-xs tracking-widest text-secondary flex items-center gap-1.5 uppercase font-semibold">
                <span className="material-symbols-outlined text-[14px] fill-1">award_star</span>
                <span>Privée Edition</span>
              </span>
            </div>

            {/* Favorite Button */}
            <button
              onClick={() => toggleWishlist(product.id, product.name)}
              className={`absolute top-4 right-4 w-10 h-10 rounded-full bg-surface-container-lowest/85 backdrop-blur-md flex items-center justify-center shadow-md transition-all hover:scale-105 ${
                isFavorited ? 'text-red-600' : 'text-primary-container hover:text-secondary'
              }`}
            >
              <span className={`material-symbols-outlined text-[20px] ${isFavorited ? 'fill-1' : ''}`}>
                favorite
              </span>
            </button>

            {/* Carousel Dot Indicators */}
            {product.gallery && product.gallery.length > 1 && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 bg-surface-container-lowest/80 backdrop-blur-md rounded-full shadow-sm">
                {product.gallery.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      activeImageIndex === idx ? 'w-6 bg-primary-container' : 'w-2 bg-outline-variant'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Thumbnail Strip */}
          {product.gallery && product.gallery.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-1">
              {product.gallery.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-20 h-24 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                    activeImageIndex === idx ? 'border-secondary scale-102 shadow-sm' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Information, Sizes & Actions */}
        <div className="lg:col-span-5 flex flex-col space-y-6">
          {/* Header Info */}
          <div className="space-y-2 border-b border-surface-container-high pb-4">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-xs tracking-widest text-secondary uppercase font-semibold">
                Perfume Paradise • Privée Collection
              </span>
              <span className="bg-secondary-container/60 text-on-secondary-container px-2.5 py-0.5 rounded-full font-label-sm text-[11px] font-semibold">
                {product.batch}
              </span>
            </div>

            <h1 className="font-headline text-3xl sm:text-4xl text-primary-container tracking-tight">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 pt-1 flex-wrap">
              <p className="font-label-md text-sm text-on-surface-variant font-medium">
                {product.subtitle}
              </p>
              <span className="w-1.5 h-1.5 rounded-full bg-outline-variant"></span>
              <span className="font-label-sm text-xs text-secondary font-bold">
                {product.concentration}
              </span>
            </div>

            {/* Ratings */}
            <div className="flex items-center gap-2 pt-1">
              <div className="flex items-center text-secondary">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="material-symbols-outlined text-[17px] fill-1">star</span>
                ))}
              </div>
              <span className="font-label-md text-sm font-bold text-on-surface">
                {product.rating}
              </span>
              <span className="text-xs text-outline">
                ({product.reviewCount} Connoisseur Reviews)
              </span>
            </div>
          </div>

          {/* Pricing Box */}
          <div className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant/30 space-y-2 shadow-xs">
            <div className="flex items-baseline justify-between">
              <div className="flex items-baseline gap-2">
                <span className="font-headline text-3xl text-primary-container font-semibold">
                  ${currentPrice.toFixed(2)}
                </span>
                <span className="font-label-sm text-xs text-outline uppercase tracking-wider">USD</span>
              </div>
              <span className="font-label-sm text-xs text-secondary bg-surface-container-lowest px-2.5 py-1 rounded-full shadow-xs border border-secondary-gold/20">
                Complimentary Parisian Courier
              </span>
            </div>
            <p className="text-xs text-on-surface-variant flex items-center gap-1.5">
              <span>Or 4 interest-free installments of ${(currentPrice / 4).toFixed(2)} with</span>
              <span className="font-bold text-on-surface bg-surface-container-highest px-1.5 py-0.5 rounded text-[11px]">
                Klarna
              </span>
            </p>
          </div>

          {/* Description */}
          <p className="text-sm text-on-surface-variant leading-relaxed">
            {product.description}
          </p>

          {/* Flacon Size Selector */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-label-md text-xs uppercase tracking-wider text-primary-container font-bold">
                Select Vessel &amp; Volume
              </span>
              <span className="text-xs text-secondary font-label-sm">
                Authentic Hand-Blown Flacon
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {product.sizes?.map(size => {
                const isSelected = selectedSize.ml === size.ml;
                return (
                  <button
                    key={size.ml}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`relative flex flex-col items-center justify-center p-3 rounded-xl transition-all duration-200 border text-center ${
                      isSelected
                        ? 'bg-surface-container-high border-secondary text-primary-container shadow-sm scale-102 ring-1 ring-secondary'
                        : 'bg-surface-container-lowest border-outline-variant/30 text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    {size.badge && (
                      <span className="absolute -top-2.5 bg-secondary text-surface px-2 py-0.5 rounded-full font-label-sm text-[8px] uppercase tracking-wider font-bold shadow-xs">
                        {size.badge}
                      </span>
                    )}
                    <span className="font-headline text-lg font-semibold">
                      {size.ml}<span className="text-xs font-normal">ml</span>
                    </span>
                    <span className="text-[10px] text-outline mt-0.5">{size.flOz}</span>
                    <span className="font-label-md text-xs font-bold text-primary-container mt-1">
                      ${size.price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Add to Cart Controls */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              {/* Quantity Selector */}
              <div className="flex items-center border border-outline-variant/40 rounded-xl bg-surface-container-low h-13 px-2">
                <button
                  type="button"
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="w-9 h-9 flex items-center justify-center text-primary-container hover:bg-surface-container rounded-lg transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">remove</span>
                </button>
                <span className="w-10 text-center font-label-md text-sm font-bold text-primary-container">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(q => q + 1)}
                  className="w-9 h-9 flex items-center justify-center text-primary-container hover:bg-surface-container rounded-lg transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">add</span>
                </button>
              </div>

              {/* Add to Bag Button */}
              <button
                type="button"
                onClick={handleAddToCart}
                className={`flex-1 h-13 py-3.5 px-6 rounded-xl font-label-lg text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 shadow-lg transition-all duration-300 active:scale-98 ${
                  isAdding
                    ? 'bg-secondary text-surface'
                    : 'bg-primary-container text-surface hover:bg-secondary'
                }`}
              >
                <span className="material-symbols-outlined text-[20px]">
                  {isAdding ? 'check_circle' : 'local_mall'}
                </span>
                <span>{isAdding ? 'Added to Bag' : `Add to Bag • $${(currentPrice * quantity).toFixed(2)}`}</span>
              </button>
            </div>

            <p className="text-center text-[11px] text-outline flex items-center justify-center gap-1.5">
              <span className="material-symbols-outlined text-[13px] text-secondary">verified_user</span>
              <span>Guaranteed Authentic &bull; Dispatched directly from Paris</span>
            </p>
          </div>

          {/* Olfactory Architecture / The Scent Pyramid */}
          {product.pyramid && (
            <div className="p-5 rounded-2xl bg-surface-container-low border border-outline-variant/30 space-y-4 shadow-sm mt-6">
              <div className="flex items-center justify-between pb-2 border-b border-surface-container-high">
                <div>
                  <span className="font-label-sm text-xs text-secondary uppercase tracking-widest font-semibold">
                    Olfactory Architecture
                  </span>
                  <h3 className="font-headline text-lg text-primary-container">The Scent Pyramid</h3>
                </div>
                <div className="w-8 h-8 rounded-full bg-secondary-fixed/30 flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined text-[18px]">filter_vintage</span>
                </div>
              </div>

              <div className="space-y-3">
                {/* Top Notes */}
                <div className="p-3.5 rounded-xl bg-surface-container-lowest border border-outline-variant/20 shadow-xs">
                  <span className="font-label-sm text-[10px] uppercase tracking-wider text-secondary font-bold block mb-1">
                    {product.pyramid.top.title}
                  </span>
                  <p className="font-headline-sm text-sm text-primary-container font-medium">
                    {product.pyramid.top.notes}
                  </p>
                  <p className="text-xs text-on-surface-variant mt-0.5">
                    {product.pyramid.top.desc}
                  </p>
                </div>

                {/* Heart Notes */}
                <div className="p-3.5 rounded-xl bg-surface-container border border-outline-variant/20 shadow-xs">
                  <span className="font-label-sm text-[10px] uppercase tracking-wider text-secondary font-bold block mb-1">
                    {product.pyramid.heart.title}
                  </span>
                  <p className="font-headline-sm text-sm text-primary-container font-medium">
                    {product.pyramid.heart.notes}
                  </p>
                  <p className="text-xs text-on-surface-variant mt-0.5">
                    {product.pyramid.heart.desc}
                  </p>
                </div>

                {/* Base Notes */}
                <div className="p-3.5 rounded-xl bg-surface-container-lowest border border-outline-variant/20 shadow-xs">
                  <span className="font-label-sm text-[10px] uppercase tracking-wider text-secondary font-bold block mb-1">
                    {product.pyramid.base.title}
                  </span>
                  <p className="font-headline-sm text-sm text-primary-container font-medium">
                    {product.pyramid.base.notes}
                  </p>
                  <p className="text-xs text-on-surface-variant mt-0.5">
                    {product.pyramid.base.desc}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Related Masterpieces */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 pt-10 border-t border-surface-container-high space-y-6">
          <div className="flex items-end justify-between">
            <div>
              <span className="font-label-sm text-xs text-secondary tracking-widest uppercase font-semibold">
                Harmonious Pairings
              </span>
              <h3 className="font-headline text-2xl text-primary-container mt-1">
                You May Also Admire
              </h3>
            </div>
            <Link to="/shop" className="font-label-sm text-xs text-secondary uppercase hover:underline">
              View All &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {relatedProducts.map(rel => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetails;

