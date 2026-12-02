import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

const OrderContext = createContext();

const INITIAL_ORDERS = [
  {
    id: 'PP-2026-9041',
    date: 'November 12, 2026',
    status: 'Delivered',
    statusColor: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    carrier: 'Maison Private Courier Concierge',
    trackingNumber: 'FR-PARIS-883921',
    total: 505.0,
    items: [
      {
        name: "L'Or de Santal",
        subtitle: 'Extrait de Parfum',
        size: '100ml',
        price: 245,
        quantity: 1,
        image:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuBEWiug99auXv3m7VvyHa0CCEFPu7NUhaTe2Ko9iMZtjwzaYSWkEPwbLEeZpy0C6AUUZhI01FUBd7Or4e7cNpS42LGBtBpnD9kZCdAeH0mImnKQ2jAAhVtwQ6lCwif6E4wtps7z6t5UnM2g7umckefi3dup6VQBmcJ8lAVCy2daWA-cgiOkuSMz2lE31l4Q4u9fTVUcBhp9VwLWzLKo0SdYyvf6iVJx9Y_HIYR_Ijw',
      },
      {
        name: 'Santal Majestueux',
        subtitle: 'Extrait de Parfum',
        size: '100ml',
        price: 260,
        quantity: 1,
        image:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuB09VsC3lQ8fI4xMpR_vJb5nN1MF64l71b8Wsdw10pjmz6Yl10QLbpsVJWOEhFcupiiajtP88Zs6CSEts0TPPMIOOh19tY41KqmLkRZnjUIrBmSQaC_DgfozvIOg6ovrM_zu6H2FxGg2-DxNYrAvQexdlp4VgrMd8aqBIWNSmIIdduLxb1PSbCAjbQTHL2iRX7DZtm_mdubqsZ8ZdxysKc2LsPDe3l_z24IUcIFgUM',
      },
    ],
    shippingAddress: {
      name: 'Elena Vance',
      address: '14 Rue du Faubourg Saint-Honoré',
      city: 'Paris',
      postalCode: '75008',
      country: 'France',
    },
    paymentMethod: 'Haute Carte Noire (Ending in •••• 4092)',
  },
  {
    id: 'PP-2026-8812',
    date: 'October 24, 2026',
    status: 'Delivered',
    statusColor: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    carrier: 'Maison White Glove Express',
    trackingNumber: 'FR-PARIS-765012',
    total: 290.0,
    items: [
      {
        name: 'Oud Noir Mystère',
        subtitle: 'Intense Flacon',
        size: '100ml',
        price: 290,
        quantity: 1,
        image:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuBV_yxDENo9ZTzV7HYu16DAqZYvIS-PhY8mimeaD8XD1wHqT2NwcEnLhunGEl3ZIAtmiZKAaIgLujEb4O7Xt3eVoUMkqhgIgtJfLty-fXXN4iB230qso5AWe09TyIJLp_1sfU5gruGt0qL7Ha9r0cWC2bhiStJqds65KIU7754dSupLN3cs-Kj6f5QTov0A4ZoGUar5l8NlbRwqaCTT2EO_8_UfuyRhokZDwejeB2s',
      },
    ],
    shippingAddress: {
      name: 'Elena Vance',
      address: '14 Rue du Faubourg Saint-Honoré',
      city: 'Paris',
      postalCode: '75008',
      country: 'France',
    },
    paymentMethod: 'Apple Pay',
  },
];

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('perfume_paradise_orders');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error reading orders from storage', e);
    }
    return INITIAL_ORDERS;
  });

  // Sync orders with backend if token exists
  useEffect(() => {
    const fetchBackendOrders = async () => {
      const token = localStorage.getItem('perfume_paradise_token');
      if (token) {
        try {
          const res = await api.getOrders();
          if (res.success && res.orders) {
            setOrders(res.orders);
          }
        } catch {
          // Keep local orders
        }
      }
    };
    fetchBackendOrders();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('perfume_paradise_orders', JSON.stringify(orders));
    } catch (e) {
      console.error('Error saving orders to storage', e);
    }
  }, [orders]);

  const placeOrder = async (orderData) => {
    const token = localStorage.getItem('perfume_paradise_token');

    if (token) {
      try {
        const res = await api.createOrder(orderData);
        if (res.success && res.order) {
          const formatted = {
            id: res.order.orderId,
            _id: res.order._id,
            date: new Date(res.order.createdAt).toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            }),
            status: res.order.status,
            statusColor: res.order.statusColor,
            carrier: res.order.carrier,
            trackingNumber: res.order.trackingNumber,
            total: res.order.total,
            items: res.order.items,
            shippingAddress: res.order.shippingAddress,
            paymentMethod: res.order.paymentMethod,
          };
          setOrders((prev) => [formatted, ...prev]);
          return formatted;
        }
      } catch (err) {
        console.warn('Backend order placement fallback note:', err.message);
      }
    }

    // Local fallback order
    const newOrder = {
      id: `PP-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      status: 'In Transit',
      statusColor: 'text-amber-800 bg-amber-50 border-amber-200',
      carrier: 'Maison White Glove Express',
      trackingNumber: `FR-EXP-${Math.floor(100000 + Math.random() * 900000)}`,
      ...orderData,
    };

    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        placeOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => useContext(OrderContext);
