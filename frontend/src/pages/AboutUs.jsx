import React from 'react';
import { Link } from 'react-router-dom';

const ATELIER_IMG = "https://lh3.googleusercontent.com/aida-public/AB6AXuBE0F6aPAY6-HUYI6ccFQUlYiuWIDEL_p_0GO0xvb-NxbSn4uhSpQWGwb0Xh9nPY6JIsJ1-AjJ5k_gOobkh3JgMU8XZwCbdf23sNUq-joJgIlFoTCQS865EaFrpeeSsH_zySUHZEpCFRv2ckBjEr0GRvr08oXtSfmH3Rbt9XIQBSPlAbVt2R8Mf73EVaEOT3F81rs451-RJgMGm_fev6ruHbL3ZBXSYP3zsSxP546o";
const BOTANICAL_IMG = "https://lh3.googleusercontent.com/aida-public/AB6AXuANPkrmT1rbdBphb2iHFZF7cY6q1gNzThj9qBka8VwUsBNTKnR065H-slC-WtmJUEXptnIsk-31KjHjB5IxKbjWLoUSIKiD4M5Efl3fOeir5K0AnaBB-rIEfnZTA_pdAkwhkMycIHbv-lviBKakebgOENn9xmeDZknmfNkHK_oqC6_chShhAywwSpsNMgkIvK_aXkJA-IztMoX3TSGuP_YOZk8PGES1abJjMeZZojg";
const FLACON_IMG = "https://lh3.googleusercontent.com/aida-public/AB6AXuBGlafCWs7QxgVRfDaq4-H-6w0JIHWQRkBx2y80Cu-pwLiMr0LsXE3R4wwZy8freHKAuLwplZ4f8u9GACYTgbuIetnVoK1lbXE8dexZrELD-NJSNdZobh-YMt3hOGDO0KC_87Epwp1JNGDDyi7t0-VHXhrDsEyH_ajUighAQOJz9MgaG88TTI3k7Wi0Xoihnok2fRNPPfjDF1HxoM9vvzdCf7WsSsqs7SIGRdHfjC4";

const AboutUs = () => {
  return (
    <div className="flex flex-col w-full pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Hero Narrative */}
      <section className="py-12 md:py-16 text-center max-w-3xl mx-auto space-y-4">
        <span className="font-label-sm text-xs text-secondary tracking-widest uppercase font-semibold">
          Artisanal Provenance &bull; Grasse &bull; Paris
        </span>
        <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl text-primary-container leading-tight">
          The Sanctuary of <span className="italic font-normal text-secondary">Rare Essence</span>
        </h1>
        <p className="font-body text-sm sm:text-base text-on-surface-variant leading-relaxed">
          Perfume Paradise was conceived as an homage to the timeless French tradition of haute parfumerie. We compose olfactory poems where each ingredient tells the story of its geographic soil, the morning mist of Grasse, and the passionate hands of master noses.
        </p>
      </section>

      {/* Visual Feature Section */}
      <div className="relative w-full h-80 sm:h-[450px] rounded-3xl overflow-hidden shadow-xl my-4 border border-outline-variant/30">
        <img
          src={ATELIER_IMG}
          alt="Maison Atelier"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-container/80 via-transparent to-transparent flex items-end p-8">
          <div className="text-surface max-w-lg">
            <span className="font-label-sm text-xs text-secondary-fixed uppercase tracking-widest">
              L'Atelier des Sens
            </span>
            <h2 className="font-headline text-2xl sm:text-3xl mt-1">
              Where Time Becomes Scent
            </h2>
            <p className="text-xs sm:text-sm text-surface-variant mt-1">
              Every formula matures in chilled glass demijohns for a minimum of twelve weeks before hand-bottling.
            </p>
          </div>
        </div>
      </div>

      {/* 3 Pillars of Haute Parfumerie */}
      <section className="py-16 space-y-12">
        <div className="text-center space-y-2">
          <span className="font-label-sm text-xs text-secondary tracking-widest uppercase font-semibold">
            Our Triad of Principles
          </span>
          <h2 className="font-headline text-3xl text-primary-container">
            The Haute Parfumerie Standard
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Pillar 1 */}
          <div className="rounded-2xl bg-surface-container-low p-6 sm:p-8 border border-outline-variant/30 space-y-4 shadow-sm">
            <div className="w-12 h-12 rounded-full bg-secondary-fixed/40 flex items-center justify-center text-secondary">
              <span className="material-symbols-outlined text-[26px]">eco</span>
            </div>
            <h3 className="font-headline text-xl text-primary-container">
              1. Uncompromising Botanical Purity
            </h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              We exclusively harvest Centifolia roses at dawn, authentic Mysore sandalwood from ethical reservations, and pure Moroccan neroli blossoms. No synthetic extenders, zero animal fixatives.
            </p>
          </div>

          {/* Pillar 2 */}
          <div className="rounded-2xl bg-surface-container-low p-6 sm:p-8 border border-outline-variant/30 space-y-4 shadow-sm">
            <div className="w-12 h-12 rounded-full bg-secondary-fixed/40 flex items-center justify-center text-secondary">
              <span className="material-symbols-outlined text-[26px]">flare</span>
            </div>
            <h3 className="font-headline text-xl text-primary-container">
              2. Master Extrait Concentrations
            </h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              While conventional storefronts dilute fragrances below 12%, our extraits de parfum boast 25% to 35% pure botanical oil concentrations, ensuring an intimate, evolving sillage that persists effortlessly.
            </p>
          </div>

          {/* Pillar 3 */}
          <div className="rounded-2xl bg-surface-container-low p-6 sm:p-8 border border-outline-variant/30 space-y-4 shadow-sm">
            <div className="w-12 h-12 rounded-full bg-secondary-fixed/40 flex items-center justify-center text-secondary">
              <span className="material-symbols-outlined text-[26px]">draw</span>
            </div>
            <h3 className="font-headline text-xl text-primary-container">
              3. Architectural Glass Artistry
            </h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Each vessel is pressed from high-density flint crystal, balanced with an antique brass magnetic cap and engraved calligraphic labels, meant to sit as an enduring sculpture on your vanity.
            </p>
          </div>
        </div>
      </section>

      {/* Two Column Visual Storytelling */}
      <section className="py-12 border-t border-surface-container-high grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-4">
          <span className="font-label-sm text-xs text-secondary tracking-widest uppercase font-semibold">
            The Grasse Harvest
          </span>
          <h2 className="font-headline text-3xl sm:text-4xl text-primary-container">
            Centuries of Artisanal Distillation
          </h2>
          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
            Nestled in the sun-drenched hills overlooking Cannes, the Grasse terroir provides microclimates found nowhere else on earth. Here, cold sea breezes meet alpine warmth, yielding jasmine of peerless sweetness and lavender of crystalline precision.
          </p>
          <div className="pt-2 flex items-center gap-6">
            <div>
              <span className="font-headline text-3xl text-secondary font-bold block">1928</span>
              <span className="text-xs text-outline font-label-md">Atelier Founded</span>
            </div>
            <div className="w-px h-10 bg-outline-variant/50"></div>
            <div>
              <span className="font-headline text-3xl text-secondary font-bold block">100%</span>
              <span className="text-xs text-outline font-label-md">Vegan Formulation</span>
            </div>
            <div className="w-px h-10 bg-outline-variant/50"></div>
            <div>
              <span className="font-headline text-3xl text-secondary font-bold block">35%</span>
              <span className="text-xs text-outline font-label-md">Max Oil Extract</span>
            </div>
          </div>
        </div>

        <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-lg border border-outline-variant/30">
          <img
            src={BOTANICAL_IMG}
            alt="Grasse Rose Petals"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mt-12 p-8 md:p-12 rounded-3xl bg-primary-container text-surface text-center space-y-4 shadow-xl">
        <span className="font-label-sm text-xs text-secondary-fixed uppercase tracking-widest font-semibold">
          Experience The Collection
        </span>
        <h2 className="font-headline text-3xl sm:text-4xl">
          Begin Your Olfactory Voyage
        </h2>
        <p className="text-sm text-surface-variant max-w-md mx-auto">
          Explore our full catalogue of handcrafted perfumes or reserve a private salon consultation in Paris.
        </p>
        <div className="pt-2 flex justify-center gap-3">
          <Link
            to="/shop"
            className="px-7 py-3.5 rounded-xl bg-secondary text-surface font-label-md text-xs uppercase tracking-wider font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-all shadow-md"
          >
            Explore Catalogue
          </Link>
          <Link
            to="/contact"
            className="px-7 py-3.5 rounded-xl bg-surface-container-lowest/15 border border-surface/20 text-surface font-label-md text-xs uppercase tracking-wider font-semibold hover:bg-surface-container-lowest/25 transition-all"
          >
            Contact Salon
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;

