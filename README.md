# NØVAK — Streetwear Storefront

A premium fashion e-commerce front end for **NØVAK**, a fictional streetwear label. Built as a frontend portfolio project with React 18 and Vite.

> NØVAK is fictional. Every product, price (TND), size, colour and stock level is demonstration data. No orders, payments, reviews or newsletter subscriptions are processed.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Features

- Campaign hero with staggered headline reveal and slow-zoom photography
- Product grid with category filters, New / Best seller toggles, price sorting and a filtered-empty state
- Skeleton loading for the catalogue and shimmer placeholders for every image
- Quick view modal: colour swatches, size selection with sold-out sizes, inline "select a size" validation
- Shopping bag drawer: quantity stepper, remove, free-shipping progress meter, custom empty state, demo checkout
- Animated bag counter and an "Added to bag" toast
- English / French switch with a cross-fade, persisted in localStorage
- Mobile navigation panel, accordion FAQ, newsletter form with blur-first validation
- Keyboard support: Escape closes overlays, focus is trapped inside and restored after closing
- Respects `prefers-reduced-motion`

## Structure

```
src/
  App.jsx                  page composition + quick-view state
  main.jsx                 entry
  styles.css               design tokens + all component styles
  data/
    images.js              every photo URL in one place (swap for real photography)
    products.js            8 demo products, categories, shipping threshold
  i18n/
    translations.js        all EN / FR copy
    LanguageContext.jsx    language provider + useLanguage()
  context/
    CartContext.jsx        cart reducer, totals, toast, drawer state
  hooks/
    useOverlay.js          Escape, scroll lock, focus trap/restore
  lib/
    fallbackImage.js       generated SVG studio fallbacks per garment + colour
    format.js              TND price formatting, email validation
  components/
    ui.jsx                 Wordmark, Icon, Badge, SmartImage, SectionHead
    Header.jsx             header, language switch, bag button, mobile menu
    Hero.jsx               hero + marquee
    ProductGrid.jsx        filters, sorting, skeletons, empty state
    ProductCard.jsx        product card + skeleton
    QuickView.jsx          modal with colour + size pickers
    CartDrawer.jsx         bag drawer, empty bag, toast
    Editorial.jsx          lookbook, craft, FAQ, newsletter, footer
```

## Replacing the photography

All images are declared in `src/data/images.js`. Replace the URLs (or point them at files in `public/`) and the whole site updates. If an image fails to load, `SmartImage` swaps in a generated studio still-life of that garment in the selected colour, so the layout never shows a broken image.

## Credits

Photography: Unsplash contributors, used under the [Unsplash License](https://unsplash.com/license). The photos are placeholders and do not show NØVAK products.
Type: Archivo and IBM Plex Mono (Google Fonts, SIL Open Font License).
