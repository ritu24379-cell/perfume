import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GENDER_COLLECTIONS, SCENT_FAMILIES } from '../data/products';

const Categories = () => {
  const [activeTab, setActiveTab] = useState('gender'); // 'gender' | 'family'
  const navigate = useNavigate();

  return (
    <div className="flex flex-col w-full pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Editorial Header */}
      <div className="pt-6 pb-6 flex flex-col gap-2 border-b border-surface-container-high">
        <div className="flex items-center gap-2">
          <span className="font-label-sm text-xs text-secondary uppercase tracking-widest font-semibold">
            Le Catalogue Olfactif
          </span>
          <div className="w-1.5 h-1.5 rounded-full bg-secondary"></div>
          <span className="font-label-sm text-xs text-outline tracking-wider">Curated Editions</span>
        </div>
        <h1 className="font-headline text-3xl sm:text-4xl text-primary-container leading-tight">
          Curated Realms <span className="italic font-normal text-secondary font-headline">&amp; Essences</span>
        </h1>
        <p className="font-body text-sm text-on-surface-variant max-w-2xl leading-relaxed">
          Explore the sanctuary of haute parfumerie through bespoke gender curations or voyage across aromatic botanical accords and olfactory hierarchies.
        </p>
      </div>

      {/* Tab Selector Toggle */}
      <div className="sticky top-16 z-30 py-4 bg-surface/90 backdrop-blur-md">
        <div className="p-1 max-w-md mx-auto rounded-full bg-surface-container flex items-center justify-between shadow-sm border border-outline-variant/30">
          <button
            onClick={() => setActiveTab('gender')}
            className={`flex-1 py-2.5 rounded-full font-label-md text-xs sm:text-sm uppercase tracking-wider text-center transition-all duration-300 font-semibold ${
              activeTab === 'gender'
                ? 'text-surface bg-primary-container shadow-md'
                : 'text-on-surface-variant hover:text-primary-container'
            }`}
          >
            By Gender & Curation
          </button>
          <button
            onClick={() => setActiveTab('family')}
            className={`flex-1 py-2.5 rounded-full font-label-md text-xs sm:text-sm uppercase tracking-wider text-center transition-all duration-300 font-semibold ${
              activeTab === 'family'
                ? 'text-surface bg-primary-container shadow-md'
                : 'text-on-surface-variant hover:text-primary-container'
            }`}
          >
            By Fragrance Family
          </button>
        </div>
      </div>

      {/* View 1: By Gender */}
      {activeTab === 'gender' && (
        <div className="flex flex-col gap-8 mt-4 animate-fade-in">
          {GENDER_COLLECTIONS.map(collection => (
            <div
              key={collection.id}
              className="group relative overflow-hidden rounded-2xl bg-surface-container-low shadow-sm hover:shadow-md transition-all duration-300 border border-outline-variant/30 flex flex-col lg:flex-row"
            >
              {/* Media Container */}
              <div className="relative w-full lg:w-1/2 h-64 sm:h-80 overflow-hidden">
                <img
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-container/90 via-primary-container/40 to-transparent"></div>
                <div className="absolute top-4 left-4 bg-surface-container-lowest/85 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-sm border border-secondary-gold/20">
                  <span className="font-label-sm text-xs text-secondary uppercase font-semibold">
                    {collection.count}
                  </span>
                </div>
                <div className="absolute bottom-4 left-5 right-5 text-surface">
                  <span className="font-label-sm text-xs text-secondary-fixed uppercase tracking-widest block mb-1">
                    {collection.frenchTitle}
                  </span>
                  <h2 className="font-headline text-2xl sm:text-3xl text-surface leading-none mb-1">
                    {collection.name}
                  </h2>
                  <p className="font-body text-xs sm:text-sm text-surface-container-high/90 italic">
                    {collection.tagline}
                  </p>
                </div>
              </div>

              {/* Accords & Action Area */}
              <div className="p-6 lg:p-8 bg-surface-container-low flex flex-col justify-between flex-1 gap-6">
                <div className="space-y-3">
                  <span className="font-label-sm text-xs text-outline uppercase tracking-wider block">
                    Signature Harmonious Accords
                  </span>
                  <div className="flex items-center gap-2 flex-wrap">
                    {collection.accords.map(accord => (
                      <span
                        key={accord}
                        className="px-3.5 py-1.5 rounded-full bg-surface-container-highest text-on-surface font-label-md text-xs shadow-xs"
                      >
                        {accord}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-surface-container-high">
                  <span className="text-xs text-outline font-body">Explore artisanal formulas</span>
                  <button
                    onClick={() => navigate(`/shop?category=${collection.id}`)}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary-container text-surface hover:bg-secondary font-label-md text-xs uppercase tracking-wider shadow-md transition-all group-hover:scale-105"
                  >
                    <span>View Collection</span>
                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* View 2: By Fragrance Family */}
      {activeTab === 'family' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4 animate-fade-in">
          {SCENT_FAMILIES.map((family, idx) => (
            <div
              key={family.id}
              className="rounded-2xl bg-surface-container-low p-5 sm:p-6 shadow-sm border border-outline-variant/30 flex flex-col justify-between gap-4 group hover:shadow-md transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-secondary-fixed/40 flex items-center justify-center text-secondary">
                      <span className="material-symbols-outlined text-[22px]">{family.icon}</span>
                    </div>
                    <div>
                      <h3 className="font-headline text-lg sm:text-xl text-primary-container leading-none">
                        {idx + 1}. {family.name}
                      </h3>
                      <span className="font-label-sm text-xs text-secondary mt-0.5 block">
                        {family.subtitle}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => navigate(`/shop?family=${family.id}`)}
                    className="font-label-sm text-xs text-secondary hover:underline uppercase flex items-center gap-0.5 font-bold"
                  >
                    View All <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                  </button>
                </div>

                {/* Banner Image */}
                <div className="relative w-full h-44 rounded-xl overflow-hidden mb-4">
                  <img
                    src={family.image}
                    alt={family.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-container/70 via-transparent to-transparent"></div>
                  <div className="absolute bottom-3 left-4 text-surface font-body text-xs">
                    {family.description}
                  </div>
                </div>

                {/* Key Olfactory Pillars */}
                <div className="space-y-2">
                  <span className="font-label-sm text-[11px] text-outline uppercase tracking-wider block">
                    Key Olfactory Pillars
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {family.pillars.map(pillar => (
                      <span
                        key={pillar}
                        className="px-3 py-1 rounded-full bg-surface-container-highest text-on-surface font-label-md text-xs"
                      >
                        {pillar}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-3 border-t border-surface-container-high flex justify-end">
                <button
                  onClick={() => navigate(`/shop?family=${family.id}`)}
                  className="w-full py-2.5 rounded-xl bg-surface-container-lowest text-primary-container hover:bg-secondary hover:text-surface font-label-md text-xs uppercase tracking-wider text-center transition-colors shadow-xs border border-outline-variant/30"
                >
                  Explore {family.name} Elixirs &rarr;
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Categories;

