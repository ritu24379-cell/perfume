import React from 'react';
import { NavLink } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';

const MobileBottomNav = () => {
  const { wishlistCount } = useWishlist();
  const { user, isAuthenticated } = useAuth();

  return (
    <nav className="lg:hidden fixed bottom-0 w-full z-40 pb-safe bg-surface/92 backdrop-blur-xl border-t border-outline-variant/30 shadow-[0_-4px_24px_rgba(42,24,16,0.06)]">
      <div className="flex justify-around items-center h-16 px-2 max-w-md mx-auto">
        {/* Home */}
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-0.5 w-16 h-14 transition-colors group ${
              isActive ? 'text-secondary font-semibold' : 'text-on-surface-variant hover:text-secondary'
            }`
          }
        >
          <span className="material-symbols-outlined text-[22px] group-hover:scale-105 transition-transform">
            spa
          </span>
          <span className="font-label-sm text-[10px]">Home</span>
        </NavLink>

        {/* Explore / Shop */}
        <NavLink
          to="/shop"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-0.5 w-16 h-14 transition-colors group ${
              isActive ? 'text-secondary font-semibold' : 'text-on-surface-variant hover:text-secondary'
            }`
          }
        >
          <span className="material-symbols-outlined text-[22px] group-hover:scale-105 transition-transform">
            auto_awesome
          </span>
          <span className="font-label-sm text-[10px]">Explore</span>
        </NavLink>

        {/* Categories */}
        <NavLink
          to="/categories"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-0.5 w-16 h-14 transition-colors group ${
              isActive ? 'text-secondary font-semibold' : 'text-on-surface-variant hover:text-secondary'
            }`
          }
        >
          <span className="material-symbols-outlined text-[22px] group-hover:scale-105 transition-transform">
            grid_view
          </span>
          <span className="font-label-sm text-[10px]">Categories</span>
        </NavLink>

        {/* Wishlist */}
        <NavLink
          to="/wishlist"
          className={({ isActive }) =>
            `relative flex flex-col items-center justify-center gap-0.5 w-16 h-14 transition-colors group ${
              isActive ? 'text-secondary font-semibold' : 'text-on-surface-variant hover:text-secondary'
            }`
          }
        >
          <div className="relative flex items-center justify-center">
            <span className="material-symbols-outlined text-[22px] group-hover:scale-105 transition-transform">
              favorite
            </span>
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-2 min-w-[14px] h-3.5 px-0.5 rounded-full bg-secondary text-surface font-label-sm text-[8px] flex items-center justify-center font-bold">
                {wishlistCount}
              </span>
            )}
          </div>
          <span className="font-label-sm text-[10px]">Wishlist</span>
        </NavLink>

        {/* Profile */}
        <NavLink
          to={isAuthenticated ? "/profile" : "/login"}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-0.5 w-16 h-14 transition-colors group ${
              isActive ? 'text-secondary font-semibold' : 'text-on-surface-variant hover:text-secondary'
            }`
          }
        >
          {isAuthenticated && user?.avatar ? (
            <img
              src={user.avatar}
              alt="Profile"
              className="w-5 h-5 rounded-full object-cover ring-1 ring-secondary/40 group-hover:ring-secondary transition-all"
            />
          ) : (
            <span className="material-symbols-outlined text-[22px] group-hover:scale-105 transition-transform">
              person
            </span>
          )}
          <span className="font-label-sm text-[10px]">Profile</span>
        </NavLink>
      </div>
    </nav>
  );
};

export default MobileBottomNav;

