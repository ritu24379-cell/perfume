import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PRODUCTS, SCENT_FAMILIES } from '../data/products';
import ProductCard from '../components/ProductCard';
import { api } from '../services/api';

const QUICK_FILTERS = [
  { id: 'all', label: 'All Scents' },
  { id: 'woody', label: 'Woody Notes' },
  { id: 'floral', label: 'Floral' },
  { id: 'unisex', label: 'Unisex' },
  { id: 'women', label: 'Pour Femme' },
  { id: 'men', label: 'Pour Homme' },
  { id: 'rare-ouds', label: 'Rare Ouds' },
  { id: 'fresh', label: 'Fresh' }
];

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [selectedQuickFilter, setSelectedQuickFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [selectedFamily, setSelectedFamily] = useState(searchParams.get('family') || 'all');
  const [selectedGender, setSelectedGender] = useState(searchParams.get('category') || 'all');
  const [priceRange, setPriceRange] = useState(500);
  const [showFiltersDrawer, setShowFiltersDrawer] = useState(false);
  const [visibleCount, setVisibleCount] = useState(8);
  const [productsList, setProductsList] = useState(PRODUCTS);

  // Load actual catalog from MongoDB backend API
  useEffect(() => {
    let isMounted = true;
    api.getProducts()
      .then((res) => {
        if (isMounted && res.success && res.products && res.products.length > 0) {
          setProductsList(res.products);
        }
      })
      .catch((err) => {
        console.warn('Using fallback catalog data:', err.message);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  // Sync URL query params with state
  useEffect(() => {
    const familyParam = searchParams.get('family');
    const categoryParam = searchParams.get('category');
    const searchParam = searchParams.get('search');

    if (familyParam) {
      setSelectedFamily(familyParam);
      setSelectedQuickFilter(familyParam);
    }
    if (categoryParam) {
      setSelectedGender(categoryParam);
      setSelectedQuickFilter(categoryParam);
    }
    if (searchParam) {
      setSearchQuery(searchParam);
    }
  }, [searchParams]);

  const handleQuickFilterClick = (filterId) => {
    setSelectedQuickFilter(filterId);
    if (filterId === 'all') {
      setSelectedFamily('all');
      setSelectedGender('all');
      setSearchParams({});
    } else if (['women', 'men', 'unisex'].includes(filterId)) {
      setSelectedGender(filterId);
      setSelectedFamily('all');
      setSearchParams({ category: filterId });
    } else {
      setSelectedFamily(filterId);
      setSelectedGender('all');
      setSearchParams({ family: filterId });
    }
  };

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return productsList.filter(p => {
      // Search term
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchName = p.name.toLowerCase().includes(query);
        const matchNotes = p.keyNotes.toLowerCase().includes(query);
        const matchFamily = p.olfactoryFamily.toLowerCase().includes(query);
        const matchDesc = p.description.toLowerCase().includes(query);
        if (!matchName && !matchNotes && !matchFamily && !matchDesc) return false;
      }

      // Gender filter
      if (selectedGender !== 'all' && p.category !== selectedGender) {
        return false;
      }

      // Family filter
      if (selectedFamily !== 'all' && p.olfactoryFamily !== selectedFamily) {
        return false;
      }

      // Price range
      if (p.price > priceRange) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0; // featured / default
    });
  }, [productsList, searchQuery, selectedGender, selectedFamily, priceRange, sortBy]);

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedQuickFilter('all');
    setSelectedFamily('all');
    setSelectedGender('all');
    setPriceRange(500);
    setSortBy('featured');
    setSearchParams({});
  };

  const displayedProducts = filteredProducts.slice(0, visibleCount);

  return (
    <div className="flex flex-col w-full pb-20">
      {/* Top Editorial Catalog Header */}
      <section className="bg-surface-container-low border-b border-surface-container-high py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-label-sm text-xs text-secondary tracking-widest uppercase font-semibold">
              Collection Privée
            </span>
            <span className="font-label-sm text-xs px-2.5 py-0.5 rounded-full bg-secondary-container/50 text-on-secondary-container font-medium">
              {filteredProducts.length} Creations Available
            </span>
          </div>
          <h1 className="font-headline text-3xl sm:text-4xl text-primary-container leading-tight">
            Haute Parfumerie Catalog
          </h1>
          <p className="font-body text-sm text-on-surface-variant max-w-xl leading-relaxed">
            Bottled symphonies crafted by master noses in Grasse. Rare botanicals, aged absolutes, and transcendent sensory signatures.
          </p>
        </div>
      </section>

      {/* Main Catalog Workspace */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        
        {/* Search, Filter Toggle & Sort Row */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline text-[20px]">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by note, accord, or nose..."
              className="w-full bg-surface-container-low text-on-surface font-body text-sm pl-10 pr-4 py-3 rounded-xl outline-none placeholder:text-outline/70 focus:bg-surface-container-lowest border border-outline-variant/30 transition-all shadow-xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-primary-container text-xs"
              >
                Clear
              </button>
            )}
          </div>

          {/* Controls: Filter Drawer Toggle & Sort */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setShowFiltersDrawer(!showFiltersDrawer)}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors border ${
                showFiltersDrawer || selectedFamily !== 'all' || selectedGender !== 'all' || priceRange < 500
                  ? 'bg-secondary text-surface border-secondary'
                  : 'bg-surface-container-low text-primary-container border-outline-variant/40 hover:bg-surface-container'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">tune</span>
              <span>Filters</span>
              {(selectedFamily !== 'all' || selectedGender !== 'all' || priceRange < 500) && (
                <span className="w-2 h-2 rounded-full bg-surface-container-lowest"></span>
              )}
            </button>

            {/* Sort Selector */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-surface-container-low font-label-md text-xs text-primary-container uppercase pl-3 pr-8 py-3 rounded-xl border border-outline-variant/40 focus:outline-none cursor-pointer"
              >
                <option value="featured">Featured Curations</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
              <span className="material-symbols-outlined pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[16px] text-outline">
                expand_more
              </span>
            </div>
          </div>
        </div>

        {/* Quick Filter Horizontal Chips */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {QUICK_FILTERS.map(chip => {
            const isActive = selectedQuickFilter === chip.id;
            return (
              <button
                key={chip.id}
                onClick={() => handleQuickFilterClick(chip.id)}
                className={`px-4 py-2 rounded-full font-label-md text-xs whitespace-nowrap transition-all shadow-xs ${
                  isActive
                    ? 'bg-primary-container text-surface font-semibold shadow-sm'
                    : 'bg-surface-container-low text-on-surface-variant hover:text-primary-container hover:bg-surface-container'
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>

        {/* Expandable Advanced Filters Drawer / Box */}
        {showFiltersDrawer && (
          <div className="p-5 rounded-2xl bg-surface-container-low border border-outline-variant/40 space-y-5 animate-fade-in">
            <div className="flex items-center justify-between pb-3 border-b border-surface-container-high">
              <span className="font-label-sm text-xs uppercase tracking-widest text-secondary font-bold">
                Advanced Scent Filters
              </span>
              <button
                onClick={clearAllFilters}
                className="text-xs text-secondary underline uppercase font-semibold"
              >
                Reset All
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {/* Gender / Collection */}
              <div className="space-y-2">
                <span className="font-label-sm text-[11px] text-outline uppercase tracking-wider block">
                  Collection Gender
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: 'all', label: 'All Collections' },
                    { id: 'women', label: 'Pour Femme' },
                    { id: 'men', label: 'Pour Homme' },
                    { id: 'unisex', label: "L'Unisexe" }
                  ].map(g => (
                    <button
                      key={g.id}
                      onClick={() => { setSelectedGender(g.id); setSelectedQuickFilter(g.id); }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-label-md ${
                        selectedGender === g.id
                          ? 'bg-primary-container text-surface font-bold'
                          : 'bg-surface-container-lowest text-on-surface hover:bg-secondary-fixed/30'
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Fragrance Family */}
              <div className="space-y-2">
                <span className="font-label-sm text-[11px] text-outline uppercase tracking-wider block">
                  Olfactory Family
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: 'all', label: 'All Families' },
                    ...SCENT_FAMILIES.map(f => ({ id: f.id, label: f.name }))
                  ].map(f => (
                    <button
                      key={f.id}
                      onClick={() => { setSelectedFamily(f.id); setSelectedQuickFilter(f.id); }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-label-md ${
                        selectedFamily === f.id
                          ? 'bg-primary-container text-surface font-bold'
                          : 'bg-surface-container-lowest text-on-surface hover:bg-secondary-fixed/30'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-label-sm text-[11px] text-outline uppercase tracking-wider">
                    Max Price
                  </span>
                  <span className="font-label-lg font-bold text-primary-container">
                    ${priceRange} USD
                  </span>
                </div>
                <input
                  type="range"
                  min="150"
                  max="500"
                  step="10"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full accent-secondary cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-outline">
                  <span>$150</span>
                  <span>$350</span>
                  <span>$500</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Product Grid */}
        {displayedProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6 pt-2">
            {displayedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center space-y-3 bg-surface-container-low rounded-2xl border border-surface-container-high">
            <span className="material-symbols-outlined text-5xl text-outline-variant">search_off</span>
            <h3 className="font-headline text-xl text-primary-container">No Matching Fragrances Found</h3>
            <p className="text-sm text-outline max-w-md mx-auto">
              We couldn't find any creations matching your current filter selection. Try adjusting your parameters or clear all filters.
            </p>
            <button
              onClick={clearAllFilters}
              className="px-6 py-2.5 rounded-lg bg-primary-container text-surface font-label-md text-xs uppercase tracking-wider hover:bg-secondary transition-all"
            >
              Reset All Filters
            </button>
          </div>
        )}

        {/* Load More Button */}
        {visibleCount < filteredProducts.length && (
          <div className="flex flex-col items-center pt-8 pb-4 space-y-2 text-center">
            <div className="w-full max-w-[200px] h-1 bg-surface-container-high rounded-full overflow-hidden">
              <div
                className="h-full bg-secondary rounded-full transition-all duration-300"
                style={{ width: `${(visibleCount / filteredProducts.length) * 100}%` }}
              ></div>
            </div>
            <span className="font-label-sm text-xs text-outline">
              Displaying {displayedProducts.length} of {filteredProducts.length} Elixirs
            </span>
            <button
              onClick={() => setVisibleCount(prev => prev + 4)}
              className="mt-2 px-8 py-3 rounded-lg bg-secondary-fixed/30 hover:bg-secondary-fixed/50 text-secondary font-label-lg text-xs uppercase tracking-widest transition-all shadow-xs flex items-center gap-2 group active:scale-95"
            >
              <span>Load More Creations</span>
              <span className="material-symbols-outlined text-[18px] group-hover:translate-y-0.5 transition-transform">
                expand_more
              </span>
            </button>
          </div>
        )}

        {/* Scent Consultation Quiz Mini-Banner */}
        <section className="p-6 md:p-8 bg-surface-container-low rounded-2xl border border-outline-variant/30 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm mt-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-secondary-container/40 text-on-secondary-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[24px]">psychology_alt</span>
            </div>
            <div>
              <h4 className="font-headline-sm text-base md:text-lg text-primary-container">
                Seeking a Signature Scent?
              </h4>
              <p className="text-xs sm:text-sm text-outline">
                Our bespoke olfactory concierge will curate 3 tailored flacons suited to your personality and skin chemistry.
              </p>
            </div>
          </div>
          <button
            onClick={() => alert("The Bespoke Olfactory Concierge quiz matches your preferences with master nose creations.")}
            className="px-5 py-2.5 rounded-lg bg-primary-container text-surface hover:bg-secondary text-xs uppercase font-label-md tracking-wider whitespace-nowrap shadow-sm transition-all"
          >
            Start Olfactory Quiz &rarr;
          </button>
        </section>
      </div>
    </div>
  );
};

export default Shop;

