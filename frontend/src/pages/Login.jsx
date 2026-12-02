import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const LOGO_URL = "https://lh3.googleusercontent.com/aida-public/AB6AXuDiOLDVvTbXgdOif331MhuveASYDsoAci28Wcg5D6XYUlz7Hy1xYI_R512ozhMfaLLK_F9L9rXI4_gtBdJUZaR5d9Q4wFlv7fuK9KsC1d6IXbuqpfTS_-rgqYz0xKWh6dTzoaYld_6naxoGoVCFXcJ8Xd0bXhX3dgqVyHBgGAgE06omL6EXYbRKfuogLOCmDiayRNt0Usl3IrtjExpzS2KSxT4WxonAdPEi7S0xfII";

const Login = () => {
  const [email, setEmail] = useState('elena.vance@paris-parfums.com');
  const [password, setPassword] = useState('••••••••••••');
  const { login } = useAuth();
  const { showToast } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = (e) => {
    e.preventDefault();
    login(email, password);
    showToast('Bienvenue. Successfully authenticated to Private Salon.');
    const from = location.state?.from || '/profile';
    navigate(from);
  };

  const handleQuickDemoLogin = () => {
    login('elena.vance@paris-parfums.com', 'demo123');
    showToast('Authenticated as VIP Connoisseur.');
    navigate('/profile');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8 bg-surface-container-low p-8 sm:p-10 rounded-3xl border border-outline-variant/30 shadow-xl">
        {/* Header Logo */}
        <div className="flex flex-col items-center text-center space-y-2">
          <img src={LOGO_URL} alt="Perfume Paradise" className="h-10 w-auto object-contain mb-2" />
          <span className="font-label-sm text-xs text-secondary uppercase tracking-widest font-semibold">
            Maison d'Édition Paris
          </span>
          <h2 className="font-headline text-3xl text-primary-container">
            Private Client Portal
          </h2>
          <p className="font-body text-xs text-outline max-w-xs">
            Sign in to access your bespoke formulations, private allocations, and salon privileges.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-label-md text-outline uppercase tracking-wider mb-1">
              Private Client Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="elena.vance@domain.com"
              className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-xl px-4 py-3 text-sm font-body text-primary-container focus:outline-none focus:border-secondary"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-xs font-label-md text-outline uppercase tracking-wider">
                Passkey Code
              </label>
              <a href="#" onClick={(e) => { e.preventDefault(); alert('Password reset instructions dispatched to your email.'); }} className="text-xs text-secondary hover:underline">
                Forgot?
              </a>
            </div>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-xl px-4 py-3 text-sm font-body text-primary-container focus:outline-none focus:border-secondary"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-primary-container text-surface hover:bg-secondary font-label-lg text-xs uppercase tracking-widest font-bold shadow-md transition-all active:scale-98"
          >
            Authenticate to Salon
          </button>
        </form>

        {/* Quick Demo Login Option */}
        <div className="space-y-3 pt-2 border-t border-surface-container-high">
          <button
            type="button"
            onClick={handleQuickDemoLogin}
            className="w-full py-2.5 rounded-xl bg-secondary-fixed/30 hover:bg-secondary-fixed/50 border border-secondary/40 text-secondary font-label-md text-xs uppercase tracking-wider font-semibold transition-all shadow-xs flex items-center justify-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[16px]">stars</span>
            <span>Instant VIP Connoisseur Login</span>
          </button>

          <p className="text-center text-xs text-outline">
            Not yet a Private Client?{' '}
            <Link to="/register" className="text-secondary font-semibold hover:underline">
              Request Invitation
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;

