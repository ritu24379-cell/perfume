import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../data/products';

const SearchModal = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      setSearchTerm('');
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const filteredProducts = searchTerm.trim() === ''
    ? []
    : PRODUCTS.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.keyNotes.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.olfactoryFamily.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase())
      );

  const handleSelectProduct = (id) => {
    onClose();
    navigate(`/product/${id}`);
  };

  const handleQuickNote = (note) => {
    setSearchTerm(note);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-6 md:pt-16 px-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-primary-container/60 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl bg-surface-container-lowest rounded-2xl shadow-[0_25px_60px_-15px_rgba(42,24,16,0.25)] border border-outline-variant/40 overflow-hidden z-10 flex flex-col max-h-[85vh]">
        {/* Header / Input Box */}
        <div className="p-4 md:p-6 border-b border-surface-container-high flex items-center gap-3">
          <span className="material-symbols-outlined text-secondary text-[24px]">search</span>
          <input
            ref={inputRef}
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by note (e.g., Sandalwood, Rose), accord, or title..."
            className="w-full bg-transparent font-body text-base md:text-lg text-primary-container placeholder:text-outline/70 focus:outline-none"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-surface-container text-outline hover:text-primary-container transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          )}
          <button
            onClick={onClose}
            className="px-3 py-1.5 rounded-lg text-xs uppercase tracking-wider font-semibold text-secondary hover:bg-secondary-fixed/30 transition-colors"
          >
            Esc
          </button>
        </div>

        {/* Content Body */}
        <div className="overflow-y-auto p-4 md:p-6 space-y-6">
          {searchTerm.trim() === '' ? (
            <div className="space-y-5">
              <div>
                <span className="font-label-sm text-[11px] text-secondary uppercase tracking-widest block mb-2.5">
                  Popular Olfactory Notes
                </span>
                <div className="flex flex-wrap gap-2">
                  {['Sandalwood', 'Damask Rose', 'Oud', 'Calabrian Bergamot', 'Vanilla Bourbon', 'Iris', 'Ambergris', 'Leather', 'Neroli'].map(note => (
                    <button
                      key={note}
                      onClick={() => handleQuickNote(note)}
                      className="px-3 py-1.5 rounded-full bg-surface-container-low hover:bg-secondary-fixed/40 text-on-surface-variant hover:text-primary-container font-label-md text-xs transition-colors"
                    >
                      {note}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="font-label-sm text-[11px] text-secondary uppercase tracking-widest block mb-2.5">
                  Explore Curations
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  <button
                    onClick={() => { onClose(); navigate('/shop?family=rare-ouds'); }}
                    className="p-3 rounded-xl bg-surface-container-low hover:bg-surface-container text-left transition-colors"
                  >
                    <span className="font-headline-sm text-sm text-primary-container block">Rare Ouds</span>
                    <span className="text-[11px] text-outline">Dark & resinous</span>
                  </button>
                  <button
                    onClick={() => { onClose(); navigate('/shop?family=floral'); }}
                    className="p-3 rounded-xl bg-surface-container-low hover:bg-surface-container text-left transition-colors"
                  >
                    <span className="font-headline-sm text-sm text-primary-container block">Pure Florals</span>
                    <span className="text-[11px] text-outline">Rose & Jasmine</span>
                  </button>
                  <button
                    onClick={() => { onClose(); navigate('/shop?category=unisex'); }}
                    className="p-3 rounded-xl bg-surface-container-low hover:bg-surface-container text-left transition-colors"
                  >
                    <span className="font-headline-sm text-sm text-primary-container block">L'Unisexe</span>
                    <span className="text-[11px] text-outline">Gender Fluid</span>
                  </button>
                </div>
              </div>
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="space-y-3">
              <span className="font-label-sm text-[11px] text-secondary uppercase tracking-widest block">
                Found {filteredProducts.length} Elixirs
              </span>
              <div className="divide-y divide-surface-container">
                {filteredProducts.map(product => (
                  <div
                    key={product.id}
                    onClick={() => handleSelectProduct(product.id)}
                    className="py-3 px-2 flex items-center gap-4 hover:bg-surface-container-low rounded-xl cursor-pointer transition-colors group"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-14 h-16 object-cover rounded-lg bg-surface-container-low shadow-xs shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="font-headline-sm text-base text-primary-container group-hover:text-secondary transition-colors truncate">
                          {product.name}
                        </h4>
                        {product.badge && (
                          <span className="px-2 py-0.5 rounded-full bg-secondary-fixed/50 text-secondary text-[9px] uppercase font-bold tracking-wider">
                            {product.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-outline font-label-md mt-0.5">{product.subtitle}</p>
                      <p className="text-xs text-on-surface-variant truncate mt-0.5">{product.keyNotes}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-label-lg font-bold text-primary-container">${product.price}</span>
                      <span className="text-[11px] text-outline block">100ml</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="py-12 text-center space-y-2">
              <span className="material-symbols-outlined text-4xl text-outline-variant">search_off</span>
              <h3 className="font-headline-sm text-lg text-primary-container">No Olfactory Matches Found</h3>
              <p className="text-sm text-outline max-w-sm mx-auto">
                No creations match "{searchTerm}". Try searching for floral notes, sandalwood, or oud.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchModal;

