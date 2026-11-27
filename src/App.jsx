import React, { useCallback, useState } from 'react';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext.jsx';
import { CartProvider } from './context/CartContext.jsx';
import { Header } from './components/Header.jsx';
import { Hero, Marquee } from './components/Hero.jsx';
import { ProductGrid } from './components/ProductGrid.jsx';
import { QuickView } from './components/QuickView.jsx';
import { CartDrawer, Toast } from './components/CartDrawer.jsx';
import { Lookbook, Craft, FAQ, Newsletter, Footer } from './components/Editorial.jsx';

function Storefront() {
  const { swapping } = useLanguage();
  const [quickView, setQuickView] = useState(null);
  const openQuickView = useCallback((p) => setQuickView(p), []);
  const closeQuickView = useCallback(() => setQuickView(null), []);

  return (
    <div className={`app ${swapping ? 'is-swapping' : ''}`}>
      <a className="skip-link" href="#shop">Skip to products</a>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <ProductGrid onQuickView={openQuickView} />
        <Lookbook onQuickView={openQuickView} />
        <Craft />
        <FAQ />
        <Newsletter />
      </main>
      <Footer />
      <QuickView product={quickView} onClose={closeQuickView} />
      <CartDrawer onQuickView={openQuickView} />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <CartProvider>
        <Storefront />
      </CartProvider>
    </LanguageProvider>
  );
}
