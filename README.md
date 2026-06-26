# ARCA — Modern E-Commerce Web Application

A clean, editorial-style e-commerce storefront built with **React.js**, **Tailwind CSS**, and **React Router**. Features a persistent shopping cart, product filtering, full product detail pages, and a polished checkout flow — all with zero backend dependencies.

---

## Live Preview

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | ^18.2.0 | UI framework |
| React DOM | ^18.2.0 | DOM rendering |
| React Router DOM | ^6.22.0 | Client-side routing |
| Vite | ^5.1.0 | Build tool & dev server |
| Tailwind CSS | ^3.4.1 | Utility-first styling |
| PostCSS | ^8.4.35 | CSS processing |
| Autoprefixer | ^10.4.17 | CSS vendor prefixes |

**Fonts (loaded via Fontshare CDN)**
- [Clash Display](https://www.fontshare.com/fonts/clash-display) — Headings & display text
- [Satoshi](https://www.fontshare.com/fonts/satoshi) — Body & UI text
- [JetBrains Mono](https://www.jetbrains.com/lp/mono/) — Labels, prices & metadata

---

## Project Structure

```
ecommerce/
├── index.html                        # HTML entry point (font CDN imports)
├── vite.config.js                    # Vite configuration
├── tailwind.config.js                # Design tokens, colors, animations
├── postcss.config.js                 # PostCSS plugins
├── package.json                      # Dependencies & npm scripts
├── README.md                         # This file
└── src/
    ├── main.jsx                      # React DOM entry point
    ├── App.jsx                       # Root — Router, CartProvider, layout
    ├── index.css                     # Global styles & Tailwind directives
    ├── context/
    │   └── CartContext.jsx           # Global cart state (useReducer + localStorage)
    ├── data/
    │   └── products.js               # Mock product catalogue (12 products)
    ├── components/
    │   ├── Navbar.jsx                # Sticky nav, search dropdown, cart badge, mobile menu
    │   ├── Footer.jsx                # Brand, nav links, newsletter signup
    │   ├── ProductCard.jsx           # Reusable product card with quick-add
    │   ├── CartItem.jsx              # Cart row with quantity controls and remove
    │   ├── CategoryFilter.jsx        # Category pill filter buttons
    │   └── Button.jsx                # Reusable button (5 variants, 4 sizes)
    └── pages/
        ├── HomePage.jsx              # Hero, bestsellers, editorial banner, new arrivals
        ├── ShopPage.jsx              # Full shop with search, filters, sort, price range
        ├── ProductDetailPage.jsx     # Product image, info, tabs, related products
        ├── CartPage.jsx              # Cart items, promo code, order summary, checkout
        └── AboutPage.jsx            # Brand story page
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm v9+ (comes with Node.js)

Verify:

```bash
node -v    # v18+
npm -v     # v9+
```

### Installation

**1. Unzip the project**

```bash
unzip ecommerce-app.zip
cd ecommerce
```

**2. Install dependencies**

```bash
npm install
```

**3. Start the dev server**

```bash
npm run dev
```

App runs at **http://localhost:5173**

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server with hot module replacement |
| `npm run build` | Build optimised production bundle → `/dist` |
| `npm run preview` | Serve the production build locally for testing |

---

## Pages & Routing

| Route | Page | Description |
|---|---|---|
| `/` | `HomePage` | Hero, featured products, editorial sections |
| `/shop` | `ShopPage` | Full product grid with filtering & sorting |
| `/shop?search=query` | `ShopPage` | Pre-filled search results |
| `/shop?category=Ceramics` | `ShopPage` | Pre-filtered by category |
| `/product/:id` | `ProductDetailPage` | Individual product detail |
| `/cart` | `CartPage` | Shopping cart & checkout flow |
| `/about` | `AboutPage` | Brand story |
| `*` | 404 inline | Not-found fallback |

---

## Features

### 🛒 Shopping Cart
- **Persistent** — cart state saved to `localStorage` under key `arca_cart`, survives page refresh
- **Global state** via React Context + `useReducer` — accessible from any component
- **Actions:** Add item, remove item, update quantity (decrement to 0 removes automatically), clear all
- **Cart badge** on navbar icon shows live item count
- **Promo code** — enter `ARCA10` for 10% off (UI demo — extend for real validation)
- **Free shipping** threshold — free above $150, $12 flat below
- **Order confirmation** — success state with mock order number after checkout

### 🔍 Search & Filtering
- **Live search** — filters by product title, category, and description
- **Category pills** — filter by All / Ceramics / Textiles / Lighting / Furniture / Objects
- **Price range slider** — max price from $20–$500
- **Sort options** — Featured, Newest, Top Rated, Price Low→High, Price High→Low
- **URL sync** — search and category params written to the URL for shareable links
- **Clear filters** — single button resets all active filters

### 🧾 Product Detail
- Full-size image with badge overlay
- Quantity picker (increment / decrement)
- Add to Cart with "Added" confirmation state
- Tabs: Details · Shipping · Returns
- Related products grid (same category)
- Breadcrumb navigation

### 📱 Responsive Design
- Mobile-first layout across all pages
- Navbar collapses to hamburger menu on mobile
- Product grid: 1 col (mobile) → 2 col (tablet) → 3–4 col (desktop)
- Cart: stacked on mobile, side-by-side on desktop
- Product detail: image above on mobile, side-by-side on desktop

---

## Cart State API

The `useCart()` hook is available in any component inside `<CartProvider>`:

```jsx
import { useCart } from '../context/CartContext'

function MyComponent() {
  const {
    items,          // CartItem[] — current cart contents
    totalItems,     // number — total quantity across all items
    totalPrice,     // number — total price before shipping/discount
    addItem,        // (product) => void
    removeItem,     // (id) => void
    updateQuantity, // (id, quantity) => void — quantity 0 removes item
    clearCart,      // () => void
  } = useCart()
}
```

### CartItem shape

```js
{
  id: number,
  title: string,
  category: string,
  price: number,
  image: string,
  quantity: number,   // added by cart context
  // ...all other product fields
}
```

---

## Product Data Schema

All products live in `src/data/products.js`. Each product follows this shape:

```js
{
  id: number,             // unique identifier (used in /product/:id route)
  title: string,          // product name
  category: string,       // must match a value in the `categories` array
  price: number,          // current price in USD
  originalPrice: number | null,  // if set, shows strikethrough + discount badge
  rating: number,         // 0–5 star rating
  reviews: number,        // review count shown in parentheses
  image: string,          // URL — Unsplash or any hosted image
  badge: 'Bestseller' | 'New' | 'Sale' | null,  // shown as overlay chip
  description: string,    // shown on product detail page
  details: string[],      // bullet list on Details tab
  inStock: boolean,       // false shows "Sold Out" overlay and disables Add to Cart
}
```

### Adding a Product

1. Open `src/data/products.js`
2. Add a new object to the `products` array following the schema above
3. Give it a unique `id` (increment from the last one)
4. Make sure `category` matches one of the values in the `categories` array at the top of the file

### Adding a Category

```js
// src/data/products.js
export const categories = ['All', 'Ceramics', 'Textiles', 'Lighting', 'Furniture', 'Objects', 'YourNewCategory']
```

---

## Customization Guide

### Colors

All design tokens are in `tailwind.config.js`:

```js
colors: {
  ink: {
    50:  '#f7f6f3',   // lightest — backgrounds
    100: '#edeae3',
    200: '#d8d2c5',
    300: '#bfb5a0',
    400: '#a39477',
    500: '#8f7d62',
    600: '#796856',
    700: '#625448',
    800: '#52463e',
    900: '#463d37',
    950: '#26201c',   // darkest — primary text, buttons
  },
  cream:   '#FAF8F5', // page background
  ember: {
    400: '#FF6B35',   // hover accent
    500: '#E8511F',   // primary accent (hover states, badges)
    600: '#C94010',
  },
  sage:    '#4A7B5E', // "New" badge, success states
  midnight:'#0F0D0B', // deepest black
}
```

### Fonts

Fonts are loaded in `index.html` via Fontshare CDN. To change them:

1. Replace the `<link>` tag in `index.html` with your font source
2. Update `tailwind.config.js`:

```js
fontFamily: {
  display: ['"Your Display Font"', 'system-ui', 'sans-serif'],
  body:    ['"Your Body Font"', 'system-ui', 'sans-serif'],
  mono:    ['"Your Mono Font"', 'monospace'],
}
```

### Button Component

The reusable `Button` component supports 5 variants and 4 sizes:

```jsx
import Button from '../components/Button'

// Variants: 'primary' | 'secondary' | 'ghost' | 'danger' | 'ember'
// Sizes:    'sm' | 'md' | 'lg' | 'xl'

<Button variant="primary" size="lg" onClick={handleClick}>
  Add to Cart
</Button>

<Button variant="secondary" disabled={loading}>
  Processing...
</Button>
```

---

## Component Reference

### `Navbar`
- Fixed to top; gains `bg-cream/95 backdrop-blur-sm shadow-sm` after 20px scroll
- **Search:** click icon → animated dropdown input → submits to `/shop?search=query`
- **Cart badge:** live item count from `useCart().totalItems`; hidden when 0
- **Mobile:** hamburger animates to ✕; slide-down menu with all nav links + cart count
- Closes mobile menu and search on route change

### `ProductCard`
- Used on HomePage, ShopPage, and ProductDetailPage (related products)
- **Desktop hover:** "Add to Cart" bar slides up from image bottom
- **Mobile:** compact `+ Add` button always visible in card footer
- **Added state:** button turns green with checkmark for 1.8 seconds after adding
- **Out of stock:** overlay on image, button disabled with "Out of Stock" label
- Links to `/product/:id` — click anywhere on card except the button navigates there

### `CartItem`
- Quantity `−` / `+` controls with `updateQuantity`; decrementing to 0 removes item
- Trash icon button calls `removeItem`
- Shows per-unit price below total when quantity > 1
- Image links to product detail page

### `CategoryFilter`
- Renders pill buttons for each entry in the `categories` array
- Selected category gets `bg-ink-950 text-cream` styling
- Calls `onSelect(category)` prop on click

### `Button`
- `variant`: `primary` (dark filled) · `secondary` (outlined) · `ghost` (text) · `danger` (red) · `ember` (orange)
- `size`: `sm` · `md` (default) · `lg` · `xl`
- Passes `disabled`, `onClick`, `type`, `className` through

### `Footer`
- Newsletter form (UI only — wire up to your email provider)
- Social icon buttons (styled placeholders)
- Navigation links grouped by: Shop · Info

---

## Page Reference

### `HomePage`
- **Hero** — dark full-viewport section with radial gradient background, category pill strip below
- **Bestsellers** — filtered from `products` where `badge === 'Bestseller'`, 3-column grid
- **Editorial banner** — sage green brand statement block
- **New Arrivals** — filtered where `badge === 'New'`, 4-column grid
- **Trust badges** — Free Shipping / Easy Returns / Secure Checkout / Handpicked

### `ShopPage`
- Search, category filter, price slider, and sort all work together in real time via `useMemo`
- URL params (`?search=`, `?category=`) are read on mount and written on filter change — links are shareable
- "Clear filters" button appears when any filter is active
- Empty state with a reset button if no products match

### `ProductDetailPage`
- Reads `:id` from URL params, finds product in `products` array
- Shows 404-style message with back link if product not found
- **Breadcrumb** — Home / Shop / Category / Product Name
- **Quantity picker** — local state, passed as multiplier to `addItem` on submit
- **Tabs** — `Details` / `Shipping` / `Returns` toggle local `activeTab` state
- **Related products** — same category, excluding current product, max 4

### `CartPage`
- Empty state with illustration and shop link
- **Promo code** — enter `ARCA10` for 10%; input disables after successful apply
- **Free shipping** — auto-applied when subtotal ≥ $150; shows "Add $X.XX for free shipping" hint
- **Checkout** — `handleCheckout()` calls `clearCart()` and shows order confirmation with mock order number; re-enables after 3.5s for demo

---

## Connecting a Real Backend

### Product Data

Replace the mock array in `src/data/products.js` with an API call. Example using `useEffect`:

```jsx
// src/hooks/useProducts.js
import { useState, useEffect } from 'react'

export default function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://your-api.com/products')
      .then(r => r.json())
      .then(data => { setProducts(data); setLoading(false) })
  }, [])

  return { products, loading }
}
```

Or use the [FakeStore API](https://fakestoreapi.com/) as a drop-in:

```js
fetch('https://fakestoreapi.com/products')
```

### Checkout / Payments

Replace the `handleCheckout` function in `CartPage.jsx`:

**Stripe (recommended)**
```bash
npm install @stripe/stripe-js @stripe/react-stripe-js
```

```jsx
import { loadStripe } from '@stripe/stripe-js'
const stripe = await loadStripe('pk_test_...')

const handleCheckout = async () => {
  const session = await fetch('/api/checkout', {
    method: 'POST',
    body: JSON.stringify({ items }),
  }).then(r => r.json())

  stripe.redirectToCheckout({ sessionId: session.id })
}
```

**Razorpay / PayPal / Snipcart** — all follow a similar pattern: create an order server-side, redirect or open a payment modal client-side.

### Authentication

Add user auth (for saved carts, order history) with:
- [Supabase Auth](https://supabase.com/docs/guides/auth) — free tier, easy setup
- [Firebase Auth](https://firebase.google.com/docs/auth) — Google Sign-In in minutes
- [Clerk](https://clerk.com) — drop-in React auth components

---

## localStorage Details

Cart data is saved under the key `arca_cart` as a JSON string:

```js
// Structure stored
{
  items: [
    { id: 1, title: "...", price: 89, quantity: 2, ...rest }
  ]
}
```

To clear cart data manually (dev/debug):

```js
// In browser console
localStorage.removeItem('arca_cart')
```

To change the storage key, edit `CartContext.jsx`:

```js
// Line ~44 and ~50
localStorage.getItem('your_key_here')
localStorage.setItem('your_key_here', ...)
```

---

## Production Build

```bash
npm run build
```

Output in `/dist`. Deploy to any static host:

| Platform | Method |
|---|---|
| **Netlify** | Drag & drop `/dist` at [app.netlify.com](https://app.netlify.com) |
| **Vercel** | `npx vercel` from project root |
| **Cloudflare Pages** | Build cmd: `npm run build` · Output dir: `dist` |
| **GitHub Pages** | Add `base: '/repo-name/'` to `vite.config.js`, use `gh-pages` package |
| **Any static host** | Upload all files inside `/dist` |

> **Important for React Router:** Any host serving a SPA needs to redirect all routes to `index.html`. On Netlify, add a `_redirects` file to `/dist`:
> ```
> /* /index.html 200
> ```
> On Vercel, this is handled automatically.

---

## Bundle Size

| File | Raw | Gzipped |
|---|---|---|
| `index.html` | 0.67 KB | 0.42 KB |
| `index.css` | 28.24 KB | 5.54 KB |
| `index.js` | 217.20 KB | 66.04 KB |

---

## Browser Support

| Browser | Support |
|---|---|
| Chrome 90+ | ✅ Full |
| Firefox 88+ | ✅ Full |
| Safari 14+ | ✅ Full |
| Edge 90+ | ✅ Full |
| IE 11 | ❌ Not supported |

---

## Performance Tips for Production

- **Replace Unsplash URLs** with your own optimised images (WebP, proper dimensions)
- **Self-host fonts** using the [`fontsource`](https://fontsource.org/) package instead of CDN for faster load and no FOUT
- **Add image lazy loading** — already on `ProductCard` via `loading="lazy"`
- **Code split pages** with React lazy + Suspense for faster initial load:

```jsx
const ShopPage = React.lazy(() => import('./pages/ShopPage'))
```

---

## License

MIT — free to use for personal and commercial projects.

---

## Credits

- Images via [Unsplash](https://unsplash.com)
- Fonts via [Fontshare](https://www.fontshare.com) (Clash Display, Satoshi)
- Built with [Vite](https://vitejs.dev), [React](https://react.dev), [React Router](https://reactrouter.com), [Tailwind CSS](https://tailwindcss.com)
