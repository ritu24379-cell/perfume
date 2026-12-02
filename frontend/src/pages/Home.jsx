import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PRODUCTS, SCENT_FAMILIES } from '../data/products';
import ProductCard from '../components/ProductCard';
import { api } from '../services/api';

const HERO_IMG = "https://lh3.googleusercontent.com/aida-public/AB6AXuBE0F6aPAY6-HUYI6ccFQUlYiuWIDEL_p_0GO0xvb-NxbSn4uhSpQWGwb0Xh9nPY6JIsJ1-AjJ5k_gOobkh3JgMU8XZwCbdf23sNUq-joJgIlFoTCQS865EaFrpeeSsH_zySUHZEpCFRv2ckBjEr0GRvr08oXtSfmH3Rbt9XIQBSPlAbVt2R8Mf73EVaEOT3F81rs451-RJgMGm_fev6ruHbL3ZBXSYP3zsSxP546o";

const CATEGORY_TABS = [
  { id: 'all', label: 'All' },
  { id: 'women', label: 'For Her' },
  { id: 'men', label: 'For Him' },
  { id: 'unisex', label: 'Unisex' },
  { id: 'rare-ouds', label: 'Rare Ouds', icon: 'local_fire_department' },
  { id: 'floral', label: 'Pure Florals' }
];

const Home = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [productsList, setProductsList] = useState(PRODUCTS);
  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;
    api.getProducts()
      .then((res) => {
        if (isMounted && res.success && res.products && res.products.length > 0) {
          setProductsList(res.products);
        }
      })
      .catch((err) => {
        console.warn('Using local products data:', err.message);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  // Filtered featured products
  const featuredProducts = productsList.filter(p => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'women' || selectedFilter === 'men' || selectedFilter === 'unisex') {
      return p.category === selectedFilter;
    }
    return p.olfactoryFamily === selectedFilter;
  }).slice(0, 4);

  return (
    <div className="flex flex-col w-full pb-16">
      {/* Section 1: Editorial Hero Banner */}
      <section className="relative max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-4 pb-10">
        <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl bg-surface-container-high border border-outline-variant/30">
          <div
            className="w-full h-[450px] md:h-[580px] bg-cover bg-center flex flex-col justify-end p-6 md:p-12 relative"
            style={{ backgroundImage: `url('${HERO_IMG}')` }}
          >
            {/* Scrim Gradient for Legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary-container/95 via-primary-container/50 to-transparent"></div>

            {/* Floating Atelier Emblem */}
            <div className="absolute top-4 left-4 md:top-6 md:left-6 z-10 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface-container-lowest/85 backdrop-blur-md shadow-md border border-secondary-gold/20">
              <span className="material-symbols-outlined text-[15px] text-secondary fill-1">award_star</span>
              <span className="font-label-sm text-[11px] text-primary-container tracking-widest uppercase font-semibold">
                Maison d'Édition Paris
              </span>
            </div>

            {/* Content Overlay */}
            <div className="relative z-10 space-y-2 md:space-y-4 max-w-2xl text-left">
              <span className="font-label-sm text-xs md:text-sm text-secondary-fixed tracking-widest uppercase font-medium">
                Parisian Haute Parfumerie
              </span>
              <h1 className="font-headline text-3xl sm:text-5xl lg:text-6xl text-surface leading-tight font-normal">
                The Art of <span className="italic font-normal text-secondary-fixed">Rare Essence</span>
              </h1>
              <p className="font-body text-sm md:text-base text-surface-variant max-w-md leading-relaxed">
                Handcrafted Parisian extrait de parfum formulated with the world's finest botanical absolutes and aged woods.
              </p>

              {/* Action Buttons */}
              <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <Link
                  to="/shop"
                  className="py-3.5 px-7 rounded-lg bg-primary-container text-surface flex items-center justify-center gap-2.5 shadow-xl hover:bg-secondary transition-all font-label-lg text-xs md:text-sm tracking-wider uppercase border border-secondary-gold/30"
                >
                  <span>Shop The Collection</span>
                  <span className="material-symbols-outlined text-[18px] text-secondary-fixed">arrow_forward</span>
                </Link>
                <Link
                  to="/categories"
                  className="py-3.5 px-6 rounded-lg bg-surface-container-lowest/15 backdrop-blur-md text-surface hover:bg-surface-container-lowest/25 flex items-center justify-center gap-2 transition-all font-label-md text-xs md:text-sm tracking-wider uppercase border border-surface/20"
                >
                  <span>Explore Fragrance Families</span>
                  <span className="material-symbols-outlined text-[16px] text-secondary-fixed">expand_circle_right</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Scent Categories Quick Bar */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="font-label-sm text-xs text-secondary tracking-widest uppercase font-semibold">
              Select Curation
            </span>
            <span className="w-1 h-1 rounded-full bg-secondary"></span>
            <span className="text-xs text-outline font-label-sm">Haute Formulations</span>
          </div>
          <span className="font-body text-xs text-outline">{PRODUCTS.length} Masterpiece Elixirs</span>
        </div>

        {/* Scrollable Filter Chips */}
        <div className="flex overflow-x-auto no-scrollbar gap-2.5 pb-2">
          {CATEGORY_TABS.map(tab => {
            const isActive = selectedFilter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedFilter(tab.id)}
                className={`shrink-0 px-4 py-2 rounded-full font-label-md text-xs sm:text-sm transition-all duration-200 flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-primary-container text-surface shadow-md'
                    : 'bg-surface-container-low text-on-surface-variant hover:bg-secondary-fixed/40 hover:text-primary-container'
                }`}
              >
                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed"></span>}
                {tab.icon && (
                  <span className="material-symbols-outlined text-[15px] text-secondary">
                    {tab.icon}
                  </span>
                )}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Section 3: Featured Perfumes Showcase */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex items-end justify-between border-b border-surface-container-high pb-4">
          <div>
            <span className="font-label-sm text-xs text-secondary tracking-widest uppercase font-semibold">
              Curated Masterpieces
            </span>
            <h2 className="font-headline text-2xl sm:text-3xl text-primary-container mt-1">
              Maison Favorites
            </h2>
          </div>
          <Link
            to="/shop"
            className="font-label-sm text-xs text-secondary uppercase hover:underline flex items-center gap-1 font-semibold group"
          >
            <span>View All ({PRODUCTS.length})</span>
            <span className="material-symbols-outlined text-[16px] group-hover:translate-x-0.5 transition-transform">
              arrow_forward
            </span>
          </Link>
        </div>

        {/* Products Grid: 2 columns mobile, 4 columns desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Section 4: Fragrance Family Explorer Cards Carousel */}
      <section className="bg-surface-container-low py-12 my-6 border-y border-outline-variant/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="font-label-sm text-xs text-secondary tracking-widest uppercase font-semibold">
                The Olfactory Wheel
              </span>
              <h2 className="font-headline text-2xl sm:text-3xl text-primary-container mt-1">
                Explore Scent Families
              </h2>
              <p className="font-body text-xs sm:text-sm text-on-surface-variant mt-1">
                Find the harmonious accords that resonate with your skin chemistry and olfactory signature.
              </p>
            </div>
            <Link
              to="/categories"
              className="font-label-sm text-xs text-secondary uppercase hover:underline flex items-center gap-1 font-semibold"
            >
              <span>Explore Taxonomy</span>
              <span className="material-symbols-outlined text-[16px]">chevron_right</span>
            </Link>
          </div>

          {/* Scent Family Cards Scroll */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {SCENT_FAMILIES.map(family => (
              <div
                key={family.id}
                onClick={() => navigate(`/shop?family=${family.id}`)}
                className="group flex flex-col bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer border border-outline-variant/20"
              >
                <div className="w-full h-28 sm:h-36 overflow-hidden relative">
                  <img
                    src={family.image}
                    alt={family.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-container/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-2 left-2.5 text-surface flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px] text-secondary-fixed">
                      {family.icon}
                    </span>
                  </div>
                </div>
                <div className="p-3">
                  <h4 className="font-headline text-base text-primary-container group-hover:text-secondary transition-colors">
                    {family.name}
                  </h4>
                  <p className="text-[11px] text-outline font-label-md">{family.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Brand Heritage & Editorial Quote */}
      <section className="max-w-4xl mx-auto w-full px-4 sm:px-6 py-10">
        <div className="relative rounded-2xl md:rounded-3xl bg-secondary-fixed/20 border border-secondary-gold/30 p-8 md:p-12 flex flex-col items-center text-center shadow-sm">
          <span className="font-headline text-6xl text-secondary opacity-50 select-none leading-none -mb-4">
            “
          </span>
          <p className="font-headline text-lg sm:text-2xl text-primary-container leading-relaxed italic max-w-xl">
            An unforgettable sensory journey that redefines modern high-perfumery with Parisian soul and Grasse botanical purity.
          </p>
          <div className="mt-4 flex flex-col items-center">
            <span className="font-label-md text-xs sm:text-sm text-primary-container tracking-widest uppercase font-semibold">
              Vogue Parfums
            </span>
            <span className="font-body text-xs text-secondary">
              Autumn Global Selection &bull; Paris
            </span>
          </div>

          <div className="mt-6 pt-4 border-t border-secondary-gold/20 flex items-center justify-center gap-6 text-on-surface-variant flex-wrap">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[18px] text-secondary">eco</span>
              <span className="font-label-sm text-xs uppercase tracking-wider">100% Vegan</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-outline-variant"></div>
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[18px] text-secondary">verified</span>
              <span className="font-label-sm text-xs uppercase tracking-wider">Cruelty Free</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-outline-variant"></div>
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[18px] text-secondary">flare</span>
              <span className="font-label-sm text-xs uppercase tracking-wider">Cold Distillation</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

