# 🌟 Perfume Paradise - Haute Parfumerie Storefront

A modern, responsive React frontend converted from the Google Stitch "Haute Parfumerie" luxury design system. Built with React 18, Vite, Tailwind CSS, and React Router v6.

---

## 🎨 Design System & Palette

- **Palette**:
  - **Cream / Warm Alabaster**: `#fcf9f4`, `#f6f3ee` (Canvas surfaces and elevated cards)
  - **Beige / Sand**: `#e5e2dd`, `#d8c7b8` (Containers and hairlines)
  - **Deep Chocolate Brown**: `#2a1810`, `#050100` (High-contrast typography, primary actions)
  - **Antique Champagne Gold**: `#775a19`, `#c5a059`, `#fed488` (Accents, star ratings, badges)
- **Typography**:
  - Headings: `Playfair Display` (Serif elegance)
  - Body & Labels: `Plus Jakarta Sans` (Contemporary precision)
  - Icons: Google `Material Symbols Outlined`

---

## 🧭 Routes & Pages

1. **Home (`/`)**: Editorial hero banner, scent curation quick bar, bestseller showcase, olfactory family carousel, Vogue Parfums testimonial, and VIP scent club newsletter.
2. **Shop (`/shop`)**: Full catalog with instant note search, olfactory family filters, price slider, and sorting.
3. **Categories (`/categories`)**: Gender Curations (*Pour Femme*, *Pour Homme*, *L'Unisexe*) and Fragrance Families (*Floral*, *Fruity*, *Woody*, *Fresh*, *Rare Ouds*).
4. **Product Details (`/product/:id`)**: High-res flacon carousel, batch badge, volume selector (50ml/100ml/200ml) with dynamic price updates, olfactory scent pyramid (Top, Heart, Base), and pairing recommendations.
5. **Wishlist (`/wishlist`)**: Saved favorite creations with "Move All to Bag" and individual removals.
6. **Cart (`/cart`)**: Allocation management with quantity stepper, coupon codes (`PARADISE10`, `MAISONVIP`), and free courier threshold.
7. **Checkout (`/checkout`)**: Multi-step checkout with delivery addresses, courier logistics options, and card/PayPal/Klarna payment authorization.
8. **My Orders (`/orders`)**: Client archive showing past orders, tracking IDs, delivery status badges, and re-order action.
9. **About Us (`/about`)**: Maison heritage, Grasse botanical harvesting, cold distillation, and 3 brand pillars.
10. **Contact Us (`/contact`)**: Atelier concierge inquiry form and Paris, London, and New York salon addresses.
11. **Profile (`/profile`)**: VIP Connoisseur client profile with editable details and scent preference tags.
12. **Login (`/login`)**: Client authentication portal with an instant 1-click VIP Demo login.
13. **Register (`/register`)**: Atelier membership request form with scent accord preferences.

---

## 🚀 How to Run the Project

### 1. Prerequisites
- Node.js (v18 or higher)
- npm or pnpm

### 2. Installation
```bash
cd frontend
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your web browser.

### 4. Build for Production
```bash
npm run build
npm run preview
```

