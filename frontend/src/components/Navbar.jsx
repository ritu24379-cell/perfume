import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import SearchModal from './SearchModal';

const LOGO_URL = "https://lh3.googleusercontent.com/aida-public/AB6AXuDiOLDVvTbXgdOif331MhuveASYDsoAci28Wcg5D6XYUlz7Hy1xYI_R512ozhMfaLLK_F9L9rXI4_gtBdJUZaR5d9Q4wFlv7fuK9KsC1d6IXbuqpfTS_-rgqYz0xKWh6dTzoaYld_6naxoGoVCFXcJ8Xd0bXhX3dgqVyHBgGAgE06omL6EXYbRKfuogLOCmDiayRNt0Usl3IrtjExpzS2KSxT4WxonAdPEi7S0xfII";

const Navbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { totalItems } = useCart();
  const { wishlistCount } = useWishlist();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <>
      {/* Top Luxury Announcement Bar */}
      <div className="bg-primary-container text-surface-container-high py-1.5 px-4 text-center text-[11px] font-label-sm uppercase tracking-widest border-b border-secondary-gold/20 flex items-center justify-center gap-2">
        <span className="material-symbols-outlined text-[13px] text-secondary-fixed">auto_awesome</span>
        <span>Complimentary Courier on all orders over $150 &bull; Two Miniature Discovery Vials Included</span>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 w-full z-40 bg-surface/90 backdrop-blur-xl border-b border-outline-variant/30 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          
          {/* Left: Mobile Menu Toggle & Brand Logo */}
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              type="button"
              aria-label="Open Navigation Menu"
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-primary-container rounded-full hover:bg-surface-container transition-colors"
            >
              <span className="material-symbols-outlined text-[24px]">menu</span>
            </button>

            <Link to="/" className="flex items-center gap-2.5 group">
              <img
                src={LOGO_URL}
                alt="Perfume Paradise Logo"
                className="h-8 sm:h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <span className="font-headline text-lg sm:text-xl font-medium tracking-wider text-primary-container uppercase">
                Perfume Paradise
              </span>
            </Link>
          </div>

          {/* Center: Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `font-label-md text-xs uppercase tracking-widest transition-colors ${
                  isActive ? 'text-secondary font-bold' : 'text-on-surface hover:text-secondary'
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/shop"
              className={({ isActive }) =>
                `font-label-md text-xs uppercase tracking-widest transition-colors ${
                  isActive ? 'text-secondary font-bold' : 'text-on-surface hover:text-secondary'
                }`
              }
            >
              Shop All
            </NavLink>
            <NavLink
              to="/categories"
              className={({ isActive }) =>
                `font-label-md text-xs uppercase tracking-widest transition-colors ${
                  isActive ? 'text-secondary font-bold' : 'text-on-surface hover:text-secondary'
                }`
              }
            >
              Categories
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `font-label-md text-xs uppercase tracking-widest transition-colors ${
                  isActive ? 'text-secondary font-bold' : 'text-on-surface hover:text-secondary'
                }`
              }
            >
              Maison Heritage
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `font-label-md text-xs uppercase tracking-widest transition-colors ${
                  isActive ? 'text-secondary font-bold' : 'text-on-surface hover:text-secondary'
                }`
              }
            >
              Contact Atelier
            </NavLink>
          </nav>

          {/* Right: Actions (Search, Wishlist, Bag, Profile) */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Search Trigger */}
            <button
              type="button"
              aria-label="Search Catalog"
              onClick={() => setSearchOpen(true)}
              className="w-10 h-10 flex items-center justify-center text-primary-container rounded-full hover:bg-surface-container transition-colors"
            >
              <span className="material-symbols-outlined text-[22px]">search</span>
            </button>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="relative w-10 h-10 flex items-center justify-center text-primary-container rounded-full hover:bg-surface-container transition-colors"
            >
              <span className="material-symbols-outlined text-[22px]">favorite</span>
              {wishlistCount > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[17px] h-4 px-1 rounded-full bg-secondary text-surface font-label-sm text-[9px] flex items-center justify-center font-bold">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Shopping Bag */}
            <Link
              to="/cart"
              aria-label="Shopping Bag"
              className="relative w-10 h-10 flex items-center justify-center text-primary-container rounded-full hover:bg-surface-container transition-colors"
            >
              <span className="material-symbols-outlined text-[22px]">local_mall</span>
              {totalItems > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[17px] h-4 px-1 rounded-full bg-primary-container text-surface font-label-sm text-[9px] flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Profile Avatar / Login */}
            {isAuthenticated ? (
              <Link
                to="/profile"
                className="w-10 h-10 flex items-center justify-center pl-1 group"
                title={`${user?.name} (${user?.status})`}
              >
                <img
                  src={user?.avatar}
                  alt={user?.name || "Profile"}
                  className="w-8 h-8 rounded-full object-cover ring-1 ring-secondary/40 group-hover:ring-secondary transition-all"
                />
              </Link>
            ) : (
              <Link
                to="/login"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-secondary text-secondary font-label-md text-xs hover:bg-secondary hover:text-surface transition-all"
              >
                <span className="material-symbols-outlined text-[16px]">account_circle</span>
                <span>Sign In</span>
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Off-Canvas Navigation Drawer */}
      <div
        className={`fixed inset-0 z-50 bg-primary-container/50 backdrop-blur-sm transition-opacity duration-300 ease-out ${
          drawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeDrawer}
      />

      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 w-[85vw] max-w-[340px] bg-surface-container-lowest/95 backdrop-blur-2xl transition-transform duration-300 ease-out flex flex-col pt-safe pb-safe shadow-[0_20px_40px_-15px_rgba(42,24,16,0.18)] ${
          drawerOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="h-16 px-4 flex items-center justify-between border-b border-surface-container">
          <div className="flex items-center gap-2">
            <img src={LOGO_URL} alt="Perfume Paradise Logo" className="h-7 w-auto object-contain" />
            <span className="font-headline text-base text-primary-container tracking-wider uppercase">
              Maison d'Édition
            </span>
          </div>
          <button
            onClick={closeDrawer}
            className="w-10 h-10 flex items-center justify-center text-primary-container rounded-full hover:bg-surface-container transition-colors"
          >
            <span className="material-symbols-outlined text-[22px]">close</span>
          </button>
        </div>

        {/* Drawer Navigation Links */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6">
          {/* Section 1: Main Catalogue */}
          <div className="space-y-1">
            <span className="font-label-sm text-[10px] text-secondary uppercase tracking-widest px-2">
              Catalogue
            </span>
            <nav className="flex flex-col">
              <Link
                to="/shop"
                onClick={closeDrawer}
                className="flex items-center justify-between py-2.5 px-2 rounded-lg text-on-surface hover:text-secondary hover:bg-surface-container-low transition-colors"
              >
                <span>Shop All Creations</span>
                <span className="material-symbols-outlined text-[18px] text-outline-variant">chevron_right</span>
              </Link>
              <Link
                to="/categories"
                onClick={closeDrawer}
                className="flex items-center justify-between py-2.5 px-2 rounded-lg text-on-surface hover:text-secondary hover:bg-surface-container-low transition-colors"
              >
                <span>Curated Realms (Men, Women, Unisex)</span>
                <span className="material-symbols-outlined text-[18px] text-outline-variant">chevron_right</span>
              </Link>
            </nav>
          </div>

          {/* Section 2: Olfactory Families */}
          <div className="space-y-2">
            <span className="font-label-sm text-[10px] text-secondary uppercase tracking-widest px-2">
              Olfactory Families
            </span>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                onClick={() => { closeDrawer(); navigate('/shop?family=floral'); }}
                className="py-2 px-3 rounded-lg bg-surface-container-low text-on-surface-variant font-label-md text-xs text-center hover:bg-secondary-fixed/40 hover:text-primary-container transition-all"
              >
                Floral
              </button>
              <button
                onClick={() => { closeDrawer(); navigate('/shop?family=fruity'); }}
                className="py-2 px-3 rounded-lg bg-surface-container-low text-on-surface-variant font-label-md text-xs text-center hover:bg-secondary-fixed/40 hover:text-primary-container transition-all"
              >
                Fruity
              </button>
              <button
                onClick={() => { closeDrawer(); navigate('/shop?family=woody'); }}
                className="py-2 px-3 rounded-lg bg-surface-container-low text-on-surface-variant font-label-md text-xs text-center hover:bg-secondary-fixed/40 hover:text-primary-container transition-all"
              >
                Woody
              </button>
              <button
                onClick={() => { closeDrawer(); navigate('/shop?family=fresh'); }}
                className="py-2 px-3 rounded-lg bg-surface-container-low text-on-surface-variant font-label-md text-xs text-center hover:bg-secondary-fixed/40 hover:text-primary-container transition-all"
              >
                Fresh
              </button>
              <button
                onClick={() => { closeDrawer(); navigate('/shop?family=rare-ouds'); }}
                className="col-span-2 py-2 px-3 rounded-lg bg-secondary-fixed/30 text-secondary font-label-md text-xs text-center hover:bg-secondary-fixed/50 transition-all font-semibold"
              >
                Luxury Exclusives & Ouds
              </button>
            </div>
          </div>

          {/* Section 3: Maison Services */}
          <div className="space-y-1">
            <span className="font-label-sm text-[10px] text-secondary uppercase tracking-widest px-2">
              Maison Services
            </span>
            <nav className="flex flex-col">
              <Link
                to="/orders"
                onClick={closeDrawer}
                className="flex items-center justify-between py-2.5 px-2 rounded-lg text-on-surface hover:text-secondary hover:bg-surface-container-low transition-colors"
              >
                <span>My Orders</span>
                <span className="material-symbols-outlined text-[18px] text-outline-variant">receipt_long</span>
              </Link>
              <Link
                to="/about"
                onClick={closeDrawer}
                className="flex items-center justify-between py-2.5 px-2 rounded-lg text-on-surface hover:text-secondary hover:bg-surface-container-low transition-colors"
              >
                <span>About Atelier</span>
                <span className="material-symbols-outlined text-[18px] text-outline-variant">history_edu</span>
              </Link>
              <Link
                to="/contact"
                onClick={closeDrawer}
                className="flex items-center justify-between py-2.5 px-2 rounded-lg text-on-surface hover:text-secondary hover:bg-surface-container-low transition-colors"
              >
                <span>Contact Us</span>
                <span className="material-symbols-outlined text-[18px] text-outline-variant">mail</span>
              </Link>
            </nav>
          </div>
        </div>

        {/* Drawer Profile Footer */}
        <div className="p-4 bg-surface-container-low/80 border-t border-surface-container flex items-center justify-between">
          {isAuthenticated ? (
            <Link
              to="/profile"
              onClick={closeDrawer}
              className="flex items-center gap-3 group w-full"
            >
              <img
                src={user?.avatar}
                alt={user?.name}
                className="w-10 h-10 rounded-full object-cover ring-1 ring-secondary/40"
              />
              <div className="flex flex-col flex-1 min-w-0">
                <span className="font-label-md text-sm text-primary-container leading-tight truncate">
                  {user?.name}
                </span>
                <span className="font-body-sm text-xs text-secondary truncate">
                  {user?.status}
                </span>
              </div>
              <span className="material-symbols-outlined text-[18px] text-outline group-hover:text-secondary transition-colors">
                chevron_right
              </span>
            </Link>
          ) : (
            <div className="flex items-center gap-2 w-full">
              <Link
                to="/login"
                onClick={closeDrawer}
                className="flex-1 py-2 text-center rounded-lg bg-primary-container text-surface text-xs font-semibold uppercase tracking-wider"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                onClick={closeDrawer}
                className="flex-1 py-2 text-center rounded-lg border border-secondary text-secondary text-xs font-semibold uppercase tracking-wider"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </aside>

      {/* Global Search Modal */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};

export default Navbar;

