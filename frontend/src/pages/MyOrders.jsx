import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useOrders } from '../context/OrderContext';
import { useCart } from '../context/CartContext';

const MyOrders = () => {
  const { orders } = useOrders();
  const { showToast } = useCart();
  const location = useLocation();
  const newOrderId = location.state?.newOrderId;

  const handleTrack = (trackingNumber) => {
    showToast(`Tracking status for ${trackingNumber}: Package dispatched via Maison White Glove Courier.`);
  };

  return (
    <div className="flex flex-col w-full pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="pt-6 pb-6 border-b border-surface-container-high">
        <span className="font-label-sm text-xs text-secondary tracking-widest uppercase font-semibold">
          Client Archives
        </span>
        <h1 className="font-headline text-3xl sm:text-4xl text-primary-container mt-1">
          My Salon Orders
        </h1>
        <p className="font-body text-xs sm:text-sm text-on-surface-variant mt-1">
          Review your private allocations, courier tracking details, and purchase provenance.
        </p>
      </div>

      {/* New Order Banner Confirmation */}
      {newOrderId && (
        <div className="mt-6 p-5 rounded-2xl bg-secondary-fixed/30 border border-secondary text-primary-container flex items-center justify-between gap-4 animate-fade-in shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-secondary text-surface flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[20px]">done_all</span>
            </div>
            <div>
              <h3 className="font-headline-sm text-base text-primary-container">
                Order {newOrderId} Successfully Placed
              </h3>
              <p className="text-xs text-on-surface-variant">
                Your bespoke flacon is now being hand-bottled and sealed with our gold wax emblem in Grasse.
              </p>
            </div>
          </div>
          <span className="font-label-sm text-xs uppercase tracking-widest text-secondary font-bold hidden sm:inline">
            In Preparation
          </span>
        </div>
      )}

      {/* Orders List */}
      {orders.length > 0 ? (
        <div className="mt-8 space-y-6">
          {orders.map(order => (
            <div
              key={order.id}
              className="rounded-2xl bg-surface-container-low border border-outline-variant/30 p-6 space-y-6 shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Top Meta Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-surface-container-high">
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="font-headline text-lg sm:text-xl text-primary-container">
                      {order.id}
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-label-md font-semibold border ${order.statusColor}`}>
                      {order.status}
                    </span>
                  </div>
                  <p className="text-xs text-outline mt-0.5">
                    Ordered on {order.date} &bull; Paid via {order.paymentMethod}
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-xs text-outline font-label-sm block">Total Valuation</span>
                  <span className="font-headline text-xl text-primary-container font-semibold">
                    ${order.total.toFixed(2)} USD
                  </span>
                </div>
              </div>

              {/* Order Items */}
              <div className="divide-y divide-surface-container-high">
                {order.items.map((item, idx) => (
                  <div key={idx} className="py-3.5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-16 sm:w-16 sm:h-20 object-cover rounded-xl bg-surface-container-lowest border border-outline-variant/30 shrink-0"
                      />
                      <div>
                        <h4 className="font-headline text-base text-primary-container">
                          {item.name}
                        </h4>
                        <p className="text-xs text-outline font-label-md">{item.subtitle}</p>
                        <p className="text-xs text-on-surface-variant mt-0.5">
                          Vessel: <span className="font-semibold">{item.size}</span> &bull; Quantity: {item.quantity}
                        </p>
                      </div>
                    </div>
                    <span className="font-label-md text-sm font-bold text-primary-container shrink-0">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Courier & Tracking Footer */}
              <div className="pt-4 border-t border-surface-container-high flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-surface-container-lowest/50 p-4 rounded-xl">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-label-md text-primary-container font-semibold">
                    <span className="material-symbols-outlined text-[16px] text-secondary">local_shipping</span>
                    <span>{order.carrier}</span>
                  </div>
                  <p className="text-xs text-outline">
                    Tracking Identifier: <strong className="font-mono text-primary-container">{order.trackingNumber}</strong>
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleTrack(order.trackingNumber)}
                    className="px-4 py-2 rounded-xl bg-surface-container-lowest border border-outline-variant/40 hover:bg-surface-container text-primary-container font-label-md text-xs uppercase tracking-wider transition-colors shadow-xs"
                  >
                    Track Dispatch
                  </button>
                  <Link
                    to="/shop"
                    className="px-4 py-2 rounded-xl bg-primary-container text-surface hover:bg-secondary font-label-md text-xs uppercase tracking-wider transition-colors shadow-xs"
                  >
                    Reorder Creation
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-24 text-center space-y-4 max-w-md mx-auto">
          <div className="w-16 h-16 rounded-full bg-surface-container-low flex items-center justify-center mx-auto text-outline">
            <span className="material-symbols-outlined text-3xl">receipt_long</span>
          </div>
          <h2 className="font-headline text-2xl text-primary-container">
            No Orders Yet
          </h2>
          <p className="text-sm text-outline leading-relaxed">
            You haven't initiated any fragrance orders with Maison Perfume Paradise.
          </p>
          <div className="pt-2">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-primary-container text-surface hover:bg-secondary font-label-md text-xs uppercase tracking-wider transition-all shadow-md"
            >
              <span>Explore Catalogue</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyOrders;

