import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';

const Profile = () => {
  const { user, isAuthenticated, logout, updateProfile } = useAuth();
  const { showToast } = useCart();
  const { orders } = useOrders();
  const navigate = useNavigate();

  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    city: user?.city || '',
    postalCode: user?.postalCode || '',
    country: user?.country || ''
  });

  if (!isAuthenticated || !user) {
    return (
      <div className="max-w-md mx-auto py-24 px-4 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-surface-container-low flex items-center justify-center mx-auto text-secondary">
          <span className="material-symbols-outlined text-3xl">account_circle</span>
        </div>
        <h2 className="font-headline text-2xl text-primary-container">
          Private Client Salon Access
        </h2>
        <p className="text-sm text-outline leading-relaxed">
          Please sign in to view your bespoke connoisseur profile, order provenance, and saved olfactory formulas.
        </p>
        <div className="pt-2 flex justify-center gap-3">
          <Link
            to="/login"
            className="px-6 py-3 rounded-xl bg-primary-container text-surface font-label-md text-xs uppercase tracking-wider shadow-md hover:bg-secondary transition-all"
          >
            Sign In
          </Link>
          <Link
            to="/register"
            className="px-6 py-3 rounded-xl border border-secondary text-secondary font-label-md text-xs uppercase tracking-wider hover:bg-secondary hover:text-surface transition-all"
          >
            Create Membership
          </Link>
        </div>
      </div>
    );
  }

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile(formData);
    setEditMode(false);
    showToast('Client Profile successfully updated.');
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="flex flex-col w-full pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Top Banner & Avatar Header */}
      <div className="pt-6 pb-8 border-b border-surface-container-high">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="relative">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover ring-2 ring-secondary shadow-md"
              />
              <span className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-secondary text-surface flex items-center justify-center shadow-sm">
                <span className="material-symbols-outlined text-[14px]">verified</span>
              </span>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="font-headline text-2xl sm:text-3xl text-primary-container">
                  {user.name}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full bg-secondary text-surface text-[10px] font-label-sm uppercase tracking-wider font-semibold">
                  {user.status}
                </span>
              </div>
              <p className="text-xs text-outline font-label-md">
                {user.email} &bull; Member since {user.joinedDate || '2024'}
              </p>
              <p className="text-xs text-secondary font-semibold">
                {user.tier} &bull; {user.loyaltyPoints} Scent Privilege Points
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => setEditMode(!editMode)}
              className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl border border-secondary text-secondary font-label-md text-xs uppercase tracking-wider hover:bg-secondary hover:text-surface transition-all"
            >
              {editMode ? 'Cancel' : 'Edit Profile'}
            </button>
            <button
              onClick={handleLogout}
              className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-outline hover:text-red-700 font-label-md text-xs uppercase tracking-wider transition-all"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
        {/* Left Column: Personal Information */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-6 sm:p-8 rounded-2xl bg-surface-container-low border border-outline-variant/30 space-y-6 shadow-sm">
            <div className="flex items-center justify-between border-b border-surface-container-high pb-3">
              <h2 className="font-headline text-xl text-primary-container">
                Private Client Dossier
              </h2>
              <span className="font-label-sm text-[11px] text-secondary uppercase font-semibold">
                Confidential
              </span>
            </div>

            {editMode ? (
              <form onSubmit={handleSave} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-label-md text-outline uppercase mb-1">Full Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-xl px-3.5 py-2.5 text-sm font-body text-primary-container focus:outline-none focus:border-secondary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-label-md text-outline uppercase mb-1">Private Email</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-xl px-3.5 py-2.5 text-sm font-body text-primary-container focus:outline-none focus:border-secondary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-label-md text-outline uppercase mb-1">Direct Phone</label>
                    <input
                      type="text"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-xl px-3.5 py-2.5 text-sm font-body text-primary-container focus:outline-none focus:border-secondary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-label-md text-outline uppercase mb-1">City</label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-xl px-3.5 py-2.5 text-sm font-body text-primary-container focus:outline-none focus:border-secondary"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-label-md text-outline uppercase mb-1">Primary Salon Shipping Address</label>
                    <input
                      type="text"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-xl px-3.5 py-2.5 text-sm font-body text-primary-container focus:outline-none focus:border-secondary"
                    />
                  </div>
                </div>

                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setEditMode(false)}
                    className="px-5 py-2 rounded-xl text-xs uppercase font-label-md text-outline hover:text-primary-container"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-primary-container text-surface hover:bg-secondary text-xs uppercase font-label-md tracking-wider font-bold shadow-md"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div>
                  <span className="text-xs text-outline font-label-sm uppercase block">Client Name</span>
                  <span className="font-headline-sm text-base text-primary-container font-medium">{user.name}</span>
                </div>
                <div>
                  <span className="text-xs text-outline font-label-sm uppercase block">Private Email</span>
                  <span className="font-body text-primary-container">{user.email}</span>
                </div>
                <div>
                  <span className="text-xs text-outline font-label-sm uppercase block">Private Telephone</span>
                  <span className="font-body text-primary-container">{user.phone}</span>
                </div>
                <div>
                  <span className="text-xs text-outline font-label-sm uppercase block">Salon Destination</span>
                  <span className="font-body text-primary-container">{user.city}, {user.country}</span>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-xs text-outline font-label-sm uppercase block">Residence Delivery Address</span>
                  <span className="font-body text-primary-container">{user.address}, {user.postalCode} {user.city}</span>
                </div>
              </div>
            )}
          </div>

          {/* Scent Preferences Card */}
          <div className="p-6 sm:p-8 rounded-2xl bg-surface-container-low border border-outline-variant/30 space-y-4 shadow-sm">
            <h3 className="font-headline text-lg text-primary-container">
              Olfactory Scent Signature Profile
            </h3>
            <p className="text-xs text-outline leading-relaxed">
              Based on your custom skin chemistry selections and historical orders, our master noses recommend focusing on warm woody extraits and balsamic resins.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {user.preferredNotes?.map(note => (
                <span
                  key={note}
                  className="px-3.5 py-1.5 rounded-full bg-secondary-fixed/40 text-secondary font-label-md text-xs font-semibold shadow-xs"
                >
                  {note}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Quick Links & VIP Perks */}
        <div className="lg:col-span-5 space-y-6">
          {/* Recent Orders Shortcut */}
          <div className="p-6 rounded-2xl bg-surface-container-low border border-outline-variant/30 space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-surface-container-high pb-3">
              <h3 className="font-headline text-lg text-primary-container">
                Recent Allocations
              </h3>
              <Link to="/orders" className="text-xs text-secondary hover:underline font-label-md uppercase font-semibold">
                View All ({orders.length}) &rarr;
              </Link>
            </div>

            {orders.length > 0 ? (
              <div className="space-y-3">
                {orders.slice(0, 2).map(ord => (
                  <div key={ord.id} className="p-3.5 rounded-xl bg-surface-container-lowest border border-outline-variant/30 flex items-center justify-between">
                    <div>
                      <h4 className="font-headline-sm text-sm text-primary-container">{ord.id}</h4>
                      <p className="text-[11px] text-outline">{ord.date} &bull; {ord.items.length} item(s)</p>
                    </div>
                    <span className="font-label-md text-xs font-bold text-primary-container">
                      ${ord.total.toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-outline">No order archives found.</p>
            )}
          </div>

          {/* Exclusive VIP Privilege Card */}
          <div className="p-6 rounded-2xl bg-primary-container text-surface border border-secondary-gold/30 space-y-3 shadow-md">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary-fixed text-[20px]">workspace_premium</span>
              <span className="font-label-sm text-xs text-secondary-fixed uppercase tracking-widest font-semibold">
                Privilège Exclusif
              </span>
            </div>
            <h4 className="font-headline text-xl text-surface">
              Private Allocation Access
            </h4>
            <p className="text-xs text-surface-variant leading-relaxed">
              As a VIP Connoisseur, you have first reservation rights to our seasonal Autumn 2026 limited 500-bottle harvest of Oud Noir Mystère.
            </p>
            <div className="pt-2">
              <Link
                to="/shop?family=rare-ouds"
                className="inline-block px-4 py-2 rounded-lg bg-secondary text-surface text-xs font-label-md uppercase tracking-wider font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-all"
              >
                Reserve Bottle
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

