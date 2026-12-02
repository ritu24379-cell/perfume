import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const LOGO_URL = "https://lh3.googleusercontent.com/aida-public/AB6AXuDiOLDVvTbXgdOif331MhuveASYDsoAci28Wcg5D6XYUlz7Hy1xYI_R512ozhMfaLLK_F9L9rXI4_gtBdJUZaR5d9Q4wFlv7fuK9KsC1d6IXbuqpfTS_-rgqYz0xKWh6dTzoaYld_6naxoGoVCFXcJ8Xd0bXhX3dgqVyHBgGAgE06omL6EXYbRKfuogLOCmDiayRNt0Usl3IrtjExpzS2KSxT4WxonAdPEi7S0xfII";

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-primary-container text-surface-container-high border-t border-secondary-gold/20 pt-16 pb-24 lg:pb-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top VIP Newsletter Section */}
        <div className="rounded-2xl bg-surface-container-lowest/5 border border-secondary-gold/20 p-6 md:p-10 mb-14 backdrop-blur-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-2">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary-fixed text-[20px]">auto_awesome</span>
                <span className="font-label-sm text-xs text-secondary-fixed uppercase tracking-widest font-semibold">
                  Le Cercle Privé
                </span>
              </div>
              <h3 className="font-headline text-2xl md:text-3xl text-surface font-normal">
                Join the VIP Scent Club
              </h3>
              <p className="font-body text-sm text-surface-container-high/80 max-w-xl leading-relaxed">
                Receive confidential allocations of limited harvest extraits, bespoke olfactory invitations, and complimentary miniature discovery vials delivered to your salon.
              </p>
            </div>

            <div className="lg:col-span-5">
              {subscribed ? (
                <div className="py-4 px-5 rounded-xl bg-secondary/20 border border-secondary text-surface space-y-1">
                  <div className="flex items-center gap-2 text-secondary-fixed">
                    <span className="material-symbols-outlined text-[20px]">mark_email_read</span>
                    <span className="font-headline-sm text-sm">Bienvenue to Le Cercle</span>
                  </div>
                  <p className="text-xs text-surface-variant">Your olfactory guide and introductory code have been dispatched to your inbox.</p>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-2">
                  <div className="flex flex-col sm:flex-row gap-2">
                    <div className="relative flex-1">
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your private email..."
                        className="w-full h-12 pl-4 pr-10 rounded-lg bg-surface-container-lowest text-on-surface placeholder:text-outline font-body text-sm focus:outline-none focus:ring-1 focus:ring-secondary"
                      />
                      <span className="material-symbols-outlined absolute right-3 top-3.5 text-[20px] text-outline pointer-events-none">
                        mail
                      </span>
                    </div>
                    <button
                      type="submit"
                      className="h-12 px-6 rounded-lg bg-secondary text-surface hover:bg-secondary-container hover:text-on-secondary-container transition-all font-label-md text-xs uppercase tracking-wider font-semibold whitespace-nowrap shadow-md"
                    >
                      Join Circle
                    </button>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-surface-container-high/60">
                    <span className="material-symbols-outlined text-[13px]">lock</span>
                    <span>Discretion assured. Unsubscribe at any moment.</span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Middle Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-surface-container-highest/20">
          {/* Brand Intro */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <img
                src={LOGO_URL}
                alt="Perfume Paradise"
                className="h-8 w-auto object-contain brightness-125"
              />
              <span className="font-headline text-xl text-surface uppercase tracking-wider">
                Perfume Paradise
              </span>
            </Link>
            <p className="text-sm text-surface-container-high/80 leading-relaxed max-w-sm">
              Artisanal French perfumery rooted in timeless Grasse traditions. We compose bottled symphonies using cold-distilled botanical absolutes, sustainably harvested resins, and rare woods.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="text-xs uppercase tracking-widest text-secondary-fixed">Salons:</span>
              <span className="text-xs text-surface-container-high">Paris &bull; New York &bull; London</span>
            </div>
          </div>

          {/* Links Column 1 */}
          <div className="space-y-3">
            <h4 className="font-label-sm text-xs text-secondary-fixed uppercase tracking-widest font-semibold">
              Creations
            </h4>
            <ul className="space-y-2 text-sm text-surface-container-high/80">
              <li>
                <Link to="/shop" className="hover:text-secondary-fixed transition-colors">
                  Shop All Extraits
                </Link>
              </li>
              <li>
                <Link to="/shop?category=women" className="hover:text-secondary-fixed transition-colors">
                  Pour Femme
                </Link>
              </li>
              <li>
                <Link to="/shop?category=men" className="hover:text-secondary-fixed transition-colors">
                  Pour Homme
                </Link>
              </li>
              <li>
                <Link to="/shop?category=unisex" className="hover:text-secondary-fixed transition-colors">
                  L'Unisexe
                </Link>
              </li>
              <li>
                <Link to="/shop?family=rare-ouds" className="hover:text-secondary-fixed transition-colors">
                  Rare Ouds & Amber
                </Link>
              </li>
            </ul>
          </div>

          {/* Links Column 2 */}
          <div className="space-y-3">
            <h4 className="font-label-sm text-xs text-secondary-fixed uppercase tracking-widest font-semibold">
              Maison
            </h4>
            <ul className="space-y-2 text-sm text-surface-container-high/80">
              <li>
                <Link to="/about" className="hover:text-secondary-fixed transition-colors">
                  Heritage & Philosophy
                </Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-secondary-fixed transition-colors">
                  Olfactory Wheel
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-secondary-fixed transition-colors">
                  Concierge & Salons
                </Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-secondary-fixed transition-colors">
                  Track Private Order
                </Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-secondary-fixed transition-colors">
                  VIP Connoisseur Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Links Column 3 */}
          <div className="space-y-3">
            <h4 className="font-label-sm text-xs text-secondary-fixed uppercase tracking-widest font-semibold">
              Client Care
            </h4>
            <ul className="space-y-2 text-sm text-surface-container-high/80">
              <li>
                <span className="block text-surface-container-high">Concierge Direct:</span>
                <span className="text-secondary-fixed text-xs">+33 1 42 68 55 00</span>
              </li>
              <li>
                <span className="block text-surface-container-high">Private Inquiries:</span>
                <span className="text-secondary-fixed text-xs">atelier@perfumeparadise.com</span>
              </li>
              <li className="pt-2 text-xs text-surface-container-high/70">
                14 Rue du Faubourg Saint-Honoré, 75008 Paris, France
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Trust & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-surface-container-high/60">
          <div className="flex items-center gap-6 flex-wrap">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px] text-secondary-fixed">eco</span>
              <span>100% Vegan</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px] text-secondary-fixed">verified</span>
              <span>Cruelty Free</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px] text-secondary-fixed">local_shipping</span>
              <span>Complimentary Courier over $150</span>
            </div>
          </div>

          <div className="text-center md:text-right">
            <p>&copy; {new Date().getFullYear()} Perfume Paradise Maison d'Édition. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

