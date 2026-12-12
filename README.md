# Whatbytes Store

A fully responsive e-commerce frontend built with Next.js 16, TypeScript, and Tailwind CSS as part of the Whatbytes Frontend Developer Intern assignment.

---

## Live Demo

> 🔗 **Vercel URL:** _Add after deployment_  
> 📦 **GitHub:** _Add after pushing_

---

## Screenshots

| Home Page | Product Detail | Cart |
|-----------|---------------|------|
| Sidebar filters, 3-column product grid | Large image, quantity selector, add to cart | Item list, order summary, quantity controls |

---

## Features

### Product Listing (`/`)
- 8 products across Electronics, Clothing, Sports, Accessories categories
- **Search** by product name, description, or brand (case-insensitive)
- **Category filter** via sidebar buttons
- **Price range slider** — drag to preview, release to apply
- All filters reflected in **URL query parameters** (`?search=&category=&price=`)
- Refreshing the page **preserves all active filters**
- Empty state with helpful message when no products match
- Mobile: collapsible sidebar drawer with overlay

### Product Detail (`/product/[id]`)
- Server-rendered with `generateStaticParams` (all 8 pages pre-built)
- Per-product `<title>` and `<meta description>` via `generateMetadata`
- Large product image, category and brand badges, SVG rating stars
- In-stock indicator
- **Quantity selector** (1–20) with Add to Cart
- Graceful 404 for invalid product IDs

### Shopping Cart (`/cart`)
- Displays all cart items with image, name, category, brand
- **Increase / decrease quantity** per item
- **Remove item** individually
- Order summary: subtotal, shipping (free over $500), 8% tax, total
- Fully functional empty cart state

### Cart Persistence
- Cart state managed via **React Context API** with `useReducer`
- Automatically saved to and restored from **`localStorage`**
- Cart badge in header updates **instantly** on add/remove
- Hydration-safe: localStorage read deferred to client mount

---

## Technology Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 16.5.1 | App Router, SSG, file-based routing |
| React | 19.3.1 | UI, Context, hooks |
| TypeScript | 5.x | Type safety throughout |
| Tailwind CSS | 4.3.3 | Utility-first styling |
| lucide-react | 1.91.0 | Icons |

No additional runtime dependencies.

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout: CartProvider, Header, Footer, Suspense
│   ├── page.tsx            # Home page: product listing + filters
│   ├── globals.css         # CSS variables, range slider styling
│   ├── cart/
│   │   └── page.tsx        # Shopping cart page
│   └── product/
│       └── [id]/
│           ├── page.tsx    # Product detail (async params, generateStaticParams)
│           └── not-found.tsx
├── components/
│   ├── Header.tsx          # Sticky header with search and cart badge
│   ├── Footer.tsx          # Dark navy 3-column footer
│   ├── Sidebar.tsx         # Category + price filters, mobile drawer
│   ├── ProductCard.tsx     # Individual product card with add-to-cart
│   ├── ProductGrid.tsx     # Responsive grid + empty state
│   ├── RatingStars.tsx     # SVG stars: full / half / empty
│   └── AddToCartSection.tsx # Quantity selector + add-to-cart (client)
├── context/
│   └── CartContext.tsx     # CartProvider, useCart hook, localStorage sync
├── data/
│   └── products.ts         # 8 products, CATEGORIES constant, getProductById
├── lib/
│   └── utils.ts            # formatPrice, filterProducts, buildQueryString, etc.
└── types/
    └── index.ts            # Product, CartItem, CartContextValue, FilterState
```

---

## Installation

**Prerequisites:** Node.js 18+, npm 9+

```bash
# Clone the repository
git clone https://github.com/<your-username>/whatbytes-store.git
cd whatbytes-store

# Install dependencies
npm install
```

---

## Local Development

```bash
# Start the dev server (Turbopack)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

```bash
# Production build
npm run build

# Start production server
npm start

# Lint
npm run lint
```

---

## URL-Based Filtering

Filters are stored in the URL, so they persist on refresh and are shareable:

| Parameter | Example | Description |
|-----------|---------|-------------|
| `search` | `?search=phone` | Search products by name/description/brand |
| `category` | `?category=Electronics` | Filter by category |
| `price` | `?price=200` | Show products up to this price |

Combined: `/?search=wireless&category=Electronics&price=300`

---

## Responsive Breakpoints

| Breakpoint | Grid Columns |
|------------|-------------|
| Mobile (< 640px) | 1 column |
| Tablet (640px–1023px) | 2 columns |
| Desktop (≥ 1024px) | 3 columns + sidebar |

---

## Git History

```
e091c8d feat: build shopping cart page with order summary
3ac3459 feat: add dynamic product detail pages
58312b5 feat: implement search and URL-based filtering on home page
de221be feat: implement product listing UI components
dedcf66 feat: build polished header and footer with cart badge
92b698b feat: add project foundation - types, product data, utils, and cart context
4cafa62 feat: build ecommerce header and footer layout
c9170a0 chore: initialize Next.js project with Tailwind CSS
f5e4fe2 Initial commit from Create Next App
```

---

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

Or connect your GitHub repository at [vercel.com/new](https://vercel.com/new) for automatic deployments on every push.

### Environment Variables

No environment variables required. All product data is static.

---

## License

MIT © 2026 Whatbytes Store
