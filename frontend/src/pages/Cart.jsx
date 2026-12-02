import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    subtotal,
    shipping,
    discountAmount,
    total,
    coupon,
    couponError,
    applyCoupon,
    removeCoupon
  } = useCart();

  const [promoInput, setPromoInput] = useState('');
  const navigate = useNavigate();

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoInput.trim()) {
      applyCoupon(promoInput);
      setPromoInput('');
    }
  };

  return (
    <div className="flex flex-col w-full pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="pt-6 pb-6 border-b border-surface-container-high">
        <span className="font-label-sm text-xs text-secondary tracking-widest uppercase font-semibold">
          Artisanal Allocations
        </span>
        <h1 className="font-headline text-3xl sm:text-4xl text-primary-container mt-1">
          Your Private Shopping Bag
        </h1>
      </div>

      {cart.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mt-8">
          {/* Cart Items List */}
          <div className="lg:col-span-8 space-y-4">
            <div className="divide-y divide-surface-container-high border-b border-surface-container-high">
              {cart.map(item => (
                <div key={item.id} className="py-6 flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-center justify-between">
                  {/* Left: Thumbnail & Meta */}
                  <div className="flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-24 sm:w-24 sm:h-28 object-cover rounded-xl bg-surface-container-low border border-outline-variant/30 shadow-xs shrink-0"
                    />
                    <div className="space-y-1">
                      <span className="font-label-sm text-[10px] text-secondary uppercase tracking-widest">
                        {item.subtitle}
                      </span>
                      <h3 className="font-headline text-lg sm:text-xl text-primary-container">
                        {item.name}
                      </h3>
                      <p className="text-xs text-outline font-label-md">
                        Volume: <span className="text-on-surface font-semibold">{item.size}</span> {item.flOz && `(${item.flOz})`}
                      </p>
                      <p className="font-label-md text-sm text-primary-container font-bold sm:hidden">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>

                  {/* Right: Quantity & Actions */}
                  <div className="flex items-center justify-between w-full sm:w-auto sm:gap-8 pt-2 sm:pt-0">
                    {/* Stepper */}
                    <div className="flex items-center border border-outline-variant/40 rounded-xl bg-surface-container-low px-2 py-1">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-7 h-7 flex items-center justify-center text-primary-container hover:bg-surface-container rounded transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <span className="material-symbols-outlined text-[16px]">remove</span>
                      </button>
                      <span className="w-8 text-center font-label-md text-xs font-bold text-primary-container">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-7 h-7 flex items-center justify-center text-primary-container hover:bg-surface-container rounded transition-colors"
                        aria-label="Increase quantity"
                      >
                        <span className="material-symbols-outlined text-[16px]">add</span>
                      </button>
                    </div>

                    {/* Price on Desktop */}
                    <div className="hidden sm:block text-right min-w-[80px]">
                      <span className="font-headline text-lg font-bold text-primary-container block">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                      <span className="text-[10px] text-outline">
                        ${item.price} each
                      </span>
                    </div>

                    {/* Delete Item */}
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="w-9 h-9 rounded-full flex items-center justify-center text-outline hover:text-red-700 hover:bg-surface-container transition-colors"
                      title="Remove from bag"
                    >
                      <span className="material-symbols-outlined text-[20px]">delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Privilege Note */}
            <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/30 flex items-center gap-3">
              <span className="material-symbols-outlined text-secondary text-[22px]">card_giftcard</span>
              <p className="text-xs text-on-surface-variant">
                Every bottle purchase includes <strong className="text-primary-container font-semibold">2 complimentary 2ml extrait discovery vials</strong> and bespoke gift packaging.
              </p>
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-4">
            <div className="p-6 rounded-2xl bg-surface-container-low border border-outline-variant/30 space-y-6 shadow-sm sticky top-24">
              <h2 className="font-headline text-xl text-primary-container border-b border-surface-container-high pb-3">
                Order Summary
              </h2>

              {/* Promo Code Form */}
              <form onSubmit={handleApplyPromo} className="space-y-2">
                <span className="font-label-sm text-[11px] text-secondary uppercase tracking-widest block font-semibold">
                  Promotional Invitation Code
                </span>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="e.g. PARADISE10 or MAISONVIP"
                    className="flex-1 bg-surface-container-lowest border border-outline-variant/40 rounded-xl px-3 py-2 text-xs font-body text-primary-container focus:outline-none focus:border-secondary uppercase"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-secondary text-surface text-xs font-label-md uppercase tracking-wider font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-all"
                  >
                    Apply
                  </button>
                </div>
                {couponError && (
                  <p className="text-[11px] text-red-600">{couponError}</p>
                )}
                {coupon && (
                  <div className="flex items-center justify-between p-2 rounded-lg bg-secondary-fixed/40 text-secondary text-xs">
                    <span>{coupon.label} (-{coupon.discountPercent}%)</span>
                    <button onClick={removeCoupon} className="underline text-[11px]">Remove</button>
                  </div>
                )}
              </form>

              {/* Price Breakdown */}
              <div className="space-y-3 text-sm border-t border-surface-container-high pt-4">
                <div className="flex justify-between text-on-surface-variant">
                  <span>Subtotal</span>
                  <span className="font-label-md text-primary-container font-medium">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>

                {coupon && (
                  <div className="flex justify-between text-secondary">
                    <span>Privée Discount</span>
                    <span className="font-label-md font-semibold">
                      -${discountAmount.toFixed(2)}
                    </span>
                  </div>
                )}

                <div className="flex justify-between text-on-surface-variant">
                  <div className="flex items-center gap-1">
                    <span>Parisian Courier</span>
                    {shipping === 0 && (
                      <span className="material-symbols-outlined text-[14px] text-secondary">check</span>
                    )}
                  </div>
                  <span className="font-label-md text-primary-container font-medium">
                    {shipping === 0 ? 'Complimentary' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>

                <div className="flex justify-between text-base font-bold text-primary-container border-t border-surface-container-high pt-3">
                  <span>Estimated Total</span>
                  <span className="font-headline text-xl text-primary-container">
                    ${total.toFixed(2)} <span className="text-xs font-normal text-outline">USD</span>
                  </span>
                </div>
              </div>

              {/* Checkout Action Button */}
              <button
                onClick={() => navigate('/checkout')}
                className="w-full py-4 rounded-xl bg-primary-container text-surface hover:bg-secondary font-label-lg text-xs uppercase tracking-widest font-bold shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group active:scale-98"
              >
                <span>Proceed to Checkout</span>
                <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </button>

              <div className="text-center">
                <Link to="/shop" className="text-xs text-secondary hover:underline uppercase tracking-wider font-label-md">
                  &larr; Continue Exploring Catalog
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="py-24 text-center space-y-4 max-w-md mx-auto">
          <div className="w-16 h-16 rounded-full bg-surface-container-low flex items-center justify-center mx-auto text-outline">
            <span className="material-symbols-outlined text-3xl">local_mall</span>
          </div>
          <h2 className="font-headline text-2xl text-primary-container">
            Your Bag is Empty
          </h2>
          <p className="text-sm text-outline leading-relaxed">
            There are currently no fragrant creations in your private shopping bag. Discover our artisanal extraits and signature curations.
          </p>
          <div className="pt-2">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-primary-container text-surface hover:bg-secondary font-label-md text-xs uppercase tracking-wider transition-all shadow-md"
            >
              <span>Explore Creations</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;

