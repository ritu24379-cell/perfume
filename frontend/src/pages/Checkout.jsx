import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';

const Checkout = () => {
  const { cart, subtotal, shipping, discountAmount, total, clearCart } = useCart();
  const { user } = useAuth();
  const { placeOrder } = useOrders();
  const navigate = useNavigate();

  // Form State
  const [formData, setFormData] = useState({
    firstName: user?.name?.split(' ')[0] || 'Elena',
    lastName: user?.name?.split(' ')[1] || 'Vance',
    email: user?.email || 'elena.vance@paris-parfums.com',
    phone: user?.phone || '+33 1 42 68 55 00',
    address: user?.address || '14 Rue du Faubourg Saint-Honoré',
    city: user?.city || 'Paris',
    postalCode: user?.postalCode || '75008',
    country: user?.country || 'France',
    giftMessage: '',
    paymentMethod: 'card', // 'card' | 'paypal' | 'klarna'
    cardNumber: '•••• •••• •••• 4092',
    cardExp: '12/28',
    cardCvc: '891'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setIsSubmitting(true);

    const orderData = {
      items: cart.map(item => ({
        name: item.name,
        subtitle: item.subtitle,
        size: item.size,
        price: item.price,
        quantity: item.quantity,
        image: item.image
      })),
      total: total,
      shippingAddress: {
        name: `${formData.firstName} ${formData.lastName}`,
        address: formData.address,
        city: formData.city,
        postalCode: formData.postalCode,
        country: formData.country
      },
      paymentMethod: formData.paymentMethod === 'card'
        ? `Haute Carte (•••• ${formData.cardNumber.slice(-4) || '4092'})`
        : formData.paymentMethod === 'paypal'
        ? 'PayPal Express'
        : 'Klarna 4-Installments',
      giftMessage: formData.giftMessage
    };

    setTimeout(() => {
      const placed = placeOrder(orderData);
      clearCart();
      setIsSubmitting(false);
      navigate('/orders', { state: { newOrderId: placed.id } });
    }, 1200);
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-2xl mx-auto py-24 px-4 text-center space-y-4">
        <h2 className="font-headline text-2xl text-primary-container">No Items to Checkout</h2>
        <p className="text-sm text-outline">Your shopping bag is currently empty.</p>
        <Link
          to="/shop"
          className="inline-block px-6 py-3 rounded-xl bg-primary-container text-surface uppercase font-label-md text-xs tracking-wider"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="pt-6 pb-6 border-b border-surface-container-high">
        <span className="font-label-sm text-xs text-secondary tracking-widest uppercase font-semibold">
          Final Allocation
        </span>
        <h1 className="font-headline text-3xl sm:text-4xl text-primary-container mt-1">
          Bespoke Checkout
        </h1>
      </div>

      <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mt-8">
        
        {/* Left Column: Client Details, Address & Payment */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Step 1: Client Information */}
          <section className="space-y-4 p-6 rounded-2xl bg-surface-container-low border border-outline-variant/30">
            <div className="flex items-center gap-2 pb-2 border-b border-surface-container-high">
              <span className="w-6 h-6 rounded-full bg-secondary text-surface text-xs font-bold flex items-center justify-center">1</span>
              <h2 className="font-headline text-lg text-primary-container">Client &amp; Delivery Destination</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-label-md text-outline uppercase tracking-wider mb-1">First Name</label>
                <input
                  type="text"
                  name="firstName"
                  required
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-xl px-3.5 py-2.5 text-sm font-body text-primary-container focus:outline-none focus:border-secondary"
                />
              </div>
              <div>
                <label className="block text-xs font-label-md text-outline uppercase tracking-wider mb-1">Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  required
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-xl px-3.5 py-2.5 text-sm font-body text-primary-container focus:outline-none focus:border-secondary"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-label-md text-outline uppercase tracking-wider mb-1">Private Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-xl px-3.5 py-2.5 text-sm font-body text-primary-container focus:outline-none focus:border-secondary"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-label-md text-outline uppercase tracking-wider mb-1">Street Address</label>
                <input
                  type="text"
                  name="address"
                  required
                  value={formData.address}
                  onChange={handleInputChange}
                  className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-xl px-3.5 py-2.5 text-sm font-body text-primary-container focus:outline-none focus:border-secondary"
                />
              </div>
              <div>
                <label className="block text-xs font-label-md text-outline uppercase tracking-wider mb-1">City</label>
                <input
                  type="text"
                  name="city"
                  required
                  value={formData.city}
                  onChange={handleInputChange}
                  className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-xl px-3.5 py-2.5 text-sm font-body text-primary-container focus:outline-none focus:border-secondary"
                />
              </div>
              <div>
                <label className="block text-xs font-label-md text-outline uppercase tracking-wider mb-1">Postal Code</label>
                <input
                  type="text"
                  name="postalCode"
                  required
                  value={formData.postalCode}
                  onChange={handleInputChange}
                  className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-xl px-3.5 py-2.5 text-sm font-body text-primary-container focus:outline-none focus:border-secondary"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-label-md text-outline uppercase tracking-wider mb-1">Country</label>
                <input
                  type="text"
                  name="country"
                  required
                  value={formData.country}
                  onChange={handleInputChange}
                  className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-xl px-3.5 py-2.5 text-sm font-body text-primary-container focus:outline-none focus:border-secondary"
                />
              </div>
            </div>
          </section>

          {/* Step 2: Delivery Courier Method */}
          <section className="space-y-4 p-6 rounded-2xl bg-surface-container-low border border-outline-variant/30">
            <div className="flex items-center gap-2 pb-2 border-b border-surface-container-high">
              <span className="w-6 h-6 rounded-full bg-secondary text-surface text-xs font-bold flex items-center justify-center">2</span>
              <h2 className="font-headline text-lg text-primary-container">White-Glove Courier Logistics</h2>
            </div>

            <div className="space-y-2">
              <label className="flex items-center justify-between p-3.5 rounded-xl border border-secondary bg-surface-container-lowest cursor-pointer shadow-xs">
                <div className="flex items-center gap-3">
                  <input type="radio" name="delivery" defaultChecked className="accent-secondary" />
                  <div>
                    <span className="font-headline-sm text-sm text-primary-container block">Maison White-Glove Standard</span>
                    <span className="text-xs text-outline">Direct from Paris (2-4 Business Days)</span>
                  </div>
                </div>
                <span className="font-label-md text-xs font-bold text-secondary">Complimentary</span>
              </label>

              <label className="flex items-center justify-between p-3.5 rounded-xl border border-outline-variant/30 bg-surface-container-lowest cursor-pointer hover:border-secondary transition-colors">
                <div className="flex items-center gap-3">
                  <input type="radio" name="delivery" className="accent-secondary" />
                  <div>
                    <span className="font-headline-sm text-sm text-primary-container block">Priority Diplomatic Air Cargo</span>
                    <span className="text-xs text-outline">Next Day Guaranteed by 12:00 PM</span>
                  </div>
                </div>
                <span className="font-label-md text-xs font-bold text-primary-container">$35.00</span>
              </label>
            </div>
          </section>

          {/* Step 3: Payment Method */}
          <section className="space-y-4 p-6 rounded-2xl bg-surface-container-low border border-outline-variant/30">
            <div className="flex items-center gap-2 pb-2 border-b border-surface-container-high">
              <span className="w-6 h-6 rounded-full bg-secondary text-surface text-xs font-bold flex items-center justify-center">3</span>
              <h2 className="font-headline text-lg text-primary-container">Payment Authorization</h2>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setFormData(f => ({ ...f, paymentMethod: 'card' }))}
                className={`py-3 px-2 rounded-xl text-center border font-label-md text-xs transition-all ${
                  formData.paymentMethod === 'card'
                    ? 'border-secondary bg-surface-container-lowest text-primary-container font-bold shadow-xs'
                    : 'border-outline-variant/30 bg-surface-container-low text-outline'
                }`}
              >
                Credit / Debit Card
              </button>
              <button
                type="button"
                onClick={() => setFormData(f => ({ ...f, paymentMethod: 'paypal' }))}
                className={`py-3 px-2 rounded-xl text-center border font-label-md text-xs transition-all ${
                  formData.paymentMethod === 'paypal'
                    ? 'border-secondary bg-surface-container-lowest text-primary-container font-bold shadow-xs'
                    : 'border-outline-variant/30 bg-surface-container-low text-outline'
                }`}
              >
                PayPal Express
              </button>
              <button
                type="button"
                onClick={() => setFormData(f => ({ ...f, paymentMethod: 'klarna' }))}
                className={`py-3 px-2 rounded-xl text-center border font-label-md text-xs transition-all ${
                  formData.paymentMethod === 'klarna'
                    ? 'border-secondary bg-surface-container-lowest text-primary-container font-bold shadow-xs'
                    : 'border-outline-variant/30 bg-surface-container-low text-outline'
                }`}
              >
                Klarna Pay Later
              </button>
            </div>

            {formData.paymentMethod === 'card' && (
              <div className="space-y-3 pt-2">
                <div>
                  <label className="block text-xs font-label-md text-outline uppercase tracking-wider mb-1">Card Number</label>
                  <input
                    type="text"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    placeholder="4000 1234 5678 9010"
                    className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-xl px-3.5 py-2.5 text-sm font-body text-primary-container focus:outline-none focus:border-secondary"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-label-md text-outline uppercase tracking-wider mb-1">Expiry Date</label>
                    <input
                      type="text"
                      name="cardExp"
                      value={formData.cardExp}
                      onChange={handleInputChange}
                      placeholder="MM/YY"
                      className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-xl px-3.5 py-2.5 text-sm font-body text-primary-container focus:outline-none focus:border-secondary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-label-md text-outline uppercase tracking-wider mb-1">Security CVC</label>
                    <input
                      type="text"
                      name="cardCvc"
                      value={formData.cardCvc}
                      onChange={handleInputChange}
                      placeholder="CVC"
                      className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-xl px-3.5 py-2.5 text-sm font-body text-primary-container focus:outline-none focus:border-secondary"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Gift Note Box */}
            <div className="pt-2">
              <label className="block text-xs font-label-md text-outline uppercase tracking-wider mb-1">
                Atelier Gift Calligraphy Note (Optional)
              </label>
              <textarea
                name="giftMessage"
                rows="2"
                value={formData.giftMessage}
                onChange={handleInputChange}
                placeholder="Inscribe a handwritten note on gold-embossed Parisian parchment..."
                className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-xl p-3 text-sm font-body text-primary-container focus:outline-none focus:border-secondary"
              ></textarea>
            </div>
          </section>
        </div>

        {/* Right Column: Order Summary & Place Order Action */}
        <div className="lg:col-span-5">
          <div className="p-6 rounded-2xl bg-surface-container-low border border-outline-variant/30 space-y-6 shadow-sm sticky top-24">
            <h2 className="font-headline text-xl text-primary-container border-b border-surface-container-high pb-3">
              Allocated Creations ({cart.length})
            </h2>

            {/* Item Previews */}
            <div className="divide-y divide-surface-container-high max-h-60 overflow-y-auto pr-1">
              {cart.map(item => (
                <div key={item.id} className="py-3 flex items-center gap-3">
                  <img src={item.image} alt={item.name} className="w-12 h-14 object-cover rounded-lg bg-surface-container-lowest shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-headline-sm text-sm text-primary-container truncate">{item.name}</h4>
                    <p className="text-[11px] text-outline">{item.size} &bull; Qty {item.quantity}</p>
                  </div>
                  <span className="font-label-md text-sm font-semibold text-primary-container">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            {/* Price Calculations */}
            <div className="space-y-2.5 text-sm border-t border-surface-container-high pt-4">
              <div className="flex justify-between text-on-surface-variant">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-secondary">
                  <span>Privée Discount</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-on-surface-variant">
                <span>Courier Service</span>
                <span>{shipping === 0 ? 'Complimentary' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-primary-container border-t border-surface-container-high pt-3">
                <span>Total Due</span>
                <span className="font-headline text-2xl text-primary-container">
                  ${total.toFixed(2)} <span className="text-xs font-normal text-outline">USD</span>
                </span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 rounded-xl bg-primary-container text-surface hover:bg-secondary font-label-lg text-xs uppercase tracking-widest font-bold shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group active:scale-98 disabled:opacity-75"
            >
              {isSubmitting ? (
                <>
                  <span className="material-symbols-outlined text-[18px] animate-spin">progress_activity</span>
                  <span>Authorizing Allocation...</span>
                </>
              ) : (
                <>
                  <span>Place Private Order</span>
                  <span className="material-symbols-outlined text-[18px] text-secondary-fixed">lock</span>
                </>
              )}
            </button>

            <p className="text-[11px] text-center text-outline">
              By authorizing, you agree to the Haute Parfumerie terms of boutique reservation and insurance.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Checkout;

